package com.stocklens.camera;

import android.Manifest;
import android.app.Activity;
import android.app.AlertDialog;
import android.bluetooth.*;
import android.bluetooth.le.*;
import android.content.pm.PackageManager;
import android.graphics.*;
import android.hardware.Camera;
import android.os.*;
import android.view.*;
import android.widget.*;
import java.io.ByteArrayOutputStream;
import java.util.*;

@SuppressWarnings("deprecation")
public final class CameraActivity extends Activity implements SurfaceHolder.Callback {
    private static final UUID SERVICE = UUID.fromString("94718f40-0dab-4eb4-a62f-bc1e500a1100");
    private static final UUID FRAMES = UUID.fromString("94718f41-0dab-4eb4-a62f-bc1e500a1100");
    private static final UUID CCC = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb");
    private static final String[] PERMISSIONS = {Manifest.permission.CAMERA,
        Manifest.permission.BLUETOOTH_CONNECT, Manifest.permission.BLUETOOTH_ADVERTISE};
    private final Handler main = new Handler(Looper.getMainLooper());
    private TextView status;
    private Button button;
    private SurfaceHolder holder;
    private Camera camera;
    private BluetoothGattServer server;
    private BluetoothGattCharacteristic frames;
    private BluetoothLeAdvertiser advertiser;
    private AlertDialog consent;
    private BluetoothDevice receiver, approved;
    private int payload = 19, offset;
    private byte[] frame;
    private long lastFrame, transmission;
    private boolean header;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        LinearLayout layout = new LinearLayout(this);
        layout.setOrientation(LinearLayout.VERTICAL);
        layout.setPadding(24,24,24,24);
        status = new TextView(this);
        status.setText("StockLens 摄像头伴侣");
        status.setTextSize(22);
        layout.addView(status);
        SurfaceView preview = new SurfaceView(this);
        preview.getHolder().addCallback(this);
        layout.addView(preview,new LinearLayout.LayoutParams(-1,0,1));
        button = new Button(this);
        button.setText("开启蓝牙摄像头");
        button.setOnClickListener(view -> {
            if (server != null) stop("已关闭摄像头");
            else if (Arrays.stream(PERMISSIONS).allMatch(p -> checkSelfPermission(p)==PackageManager.PERMISSION_GRANTED)) start();
            else requestPermissions(PERMISSIONS,1);
        });
        layout.addView(button);
        setContentView(layout);
    }

    @Override public void onRequestPermissionsResult(int code,String[] names,int[] grants) {
        super.onRequestPermissionsResult(code,names,grants);
        if (code!=1) return;
        if (grants.length==PERMISSIONS.length && Arrays.stream(grants).allMatch(g -> g==PackageManager.PERMISSION_GRANTED)) start();
        else status.setText("请允许摄像头和附近设备权限。");
    }

    private void start() {
        BluetoothManager manager = getSystemService(BluetoothManager.class);
        BluetoothAdapter adapter = manager.getAdapter();
        if (adapter==null || !adapter.isEnabled() || (advertiser=adapter.getBluetoothLeAdvertiser())==null) {
            status.setText("请开启蓝牙。此手机需支持 BLE 广播。"); return;
        }
        try {
            server = manager.openGattServer(this,gatt);
            if (server==null) throw new IllegalStateException();
            frames = new BluetoothGattCharacteristic(FRAMES,BluetoothGattCharacteristic.PROPERTY_NOTIFY,0);
            frames.addDescriptor(new BluetoothGattDescriptor(CCC,BluetoothGattDescriptor.PERMISSION_WRITE_ENCRYPTED));
            BluetoothGattService service = new BluetoothGattService(SERVICE,BluetoothGattService.SERVICE_TYPE_PRIMARY);
            service.addCharacteristic(frames);
            button.setText("停止");
            status.setText("正在启动蓝牙…");
            if (!server.addService(service)) throw new IllegalStateException();
        } catch (RuntimeException failure) { stop("无法启动蓝牙。"); }
    }

    private final AdvertiseCallback advertising = new AdvertiseCallback() {
        @Override public void onStartSuccess(AdvertiseSettings settings) {
            if (server!=null) status.setText("等待接收设备。批准连接前，摄像头保持关闭。");
        }
        @Override public void onStartFailure(int error) { if (server!=null) stop("蓝牙广播失败。"); }
    };

    private final BluetoothGattServerCallback gatt = new BluetoothGattServerCallback() {
        @Override public void onServiceAdded(int result,BluetoothGattService service) {
            main.post(() -> {
                if (server==null || frames!=service.getCharacteristic(FRAMES)) return;
                if (result!=BluetoothGatt.GATT_SUCCESS) { stop("蓝牙摄像头服务未能启动。"); return; }
                advertiser.startAdvertising(new AdvertiseSettings.Builder().setConnectable(true)
                    .setAdvertiseMode(AdvertiseSettings.ADVERTISE_MODE_LOW_LATENCY).build(),
                    new AdvertiseData.Builder().addServiceUuid(new ParcelUuid(SERVICE)).build(),
                    new AdvertiseData.Builder().setIncludeDeviceName(true).build(),advertising);
            });
        }
        @Override public void onConnectionStateChange(BluetoothDevice device,int result,int state) {
            main.post(() -> {
                if (server==null) return;
                if (state==BluetoothProfile.STATE_CONNECTED) {
                    if (receiver!=null && !receiver.equals(device)) server.cancelConnection(device);
                    else { receiver=device; payload=19; }
                } else if (state==BluetoothProfile.STATE_DISCONNECTED && device.equals(receiver)) {
                    receiver=null; clearApproval(); status.setText("已断开。等待下一次连接。");
                }
            });
        }
        @Override public void onMtuChanged(BluetoothDevice device,int mtu) {
            main.post(() -> {if (device.equals(receiver)) payload=Math.max(19,Math.min(510,mtu-4));});
        }
        @Override public void onDescriptorWriteRequest(BluetoothDevice device,int id,BluetoothGattDescriptor descriptor,
                boolean prepared,boolean response,int position,byte[] value) {
            main.post(() -> {
                if (server==null) return;
                boolean enable=Arrays.equals(value,BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE);
                boolean disable=Arrays.equals(value,BluetoothGattDescriptor.DISABLE_NOTIFICATION_VALUE);
                boolean valid=descriptor.getCharacteristic()==frames && !prepared && position==0 &&
                    device.equals(receiver) && device.getBondState()==BluetoothDevice.BOND_BONDED && (enable || disable);
                if (response) server.sendResponse(device,id,valid ? BluetoothGatt.GATT_SUCCESS : BluetoothGatt.GATT_FAILURE,0,null);
                if (!valid) return;
                if (disable) clearApproval();
                else if (!device.equals(approved) && consent==null) requestConsent(device);
            });
        }
        @Override public void onNotificationSent(BluetoothDevice device,int result) {
            main.post(() -> {
                if (!device.equals(approved) || frame==null) return;
                if (result==BluetoothGatt.GATT_SUCCESS) sendNext(); else frame=null;
            });
        }
    };

    private void requestConsent(BluetoothDevice device) {
        String name=device.getName()==null ? "已配对设备" : device.getName();
        consent=new AlertDialog.Builder(this).setTitle("允许接收摄像头画面？")
            .setMessage(name+"\n"+device.getAddress()+"\n仅在确认这是你的 StockLens 主端后选择允许。")
            .setPositiveButton("允许本次连接",(dialog,which) -> {
                consent=null;
                if (server!=null && device.equals(receiver) && device.getBondState()==BluetoothDevice.BOND_BONDED) startCamera(device);
            })
            .setNegativeButton("拒绝",(dialog,which) -> reject(device))
            .setOnCancelListener(dialog -> reject(device)).show();
    }

    private void reject(BluetoothDevice device) {
        consent=null;
        if (server!=null) server.cancelConnection(device);
    }

    private void startCamera(BluetoothDevice device) {
        try {
            if (holder==null) throw new IllegalStateException();
            camera=Camera.open();
            Camera.Parameters options=camera.getParameters();
            Camera.Size size=Collections.min(options.getSupportedPreviewSizes(),Comparator.comparingInt(
                item -> Math.abs(item.width-320)+Math.abs(item.height-240)));
            options.setPreviewSize(size.width,size.height);
            options.setPreviewFormat(ImageFormat.NV21);
            camera.setParameters(options);
            camera.setDisplayOrientation(90);
            camera.setPreviewDisplay(holder);
            approved=device;
            camera.setPreviewCallback((bytes,source) -> capture(bytes,size));
            camera.startPreview();
            status.setText("正在向 "+device.getName()+" 发送画面");
        } catch (Exception failure) { stop("摄像头无法启动。"); }
    }

    private void capture(byte[] data,Camera.Size size) {
        long now=SystemClock.elapsedRealtime();
        if (approved==null || !approved.equals(receiver) || frame!=null || now-lastFrame<1100) return;
        lastFrame=now;
        ByteArrayOutputStream jpeg=new ByteArrayOutputStream();
        YuvImage image=new YuvImage(data,ImageFormat.NV21,size.width,size.height,null);
        if (!image.compressToJpeg(new Rect(0,0,size.width,size.height),40,jpeg) || jpeg.size()>24576) return;
        frame=jpeg.toByteArray(); offset=0; header=true;
        long current=++transmission;
        main.postDelayed(() -> {
            if (transmission==current && frame!=null && approved!=null) server.cancelConnection(approved);
        },9000);
        sendNext();
    }

    private void sendNext() {
        if (approved==null || !approved.equals(receiver) || approved.getBondState()!=BluetoothDevice.BOND_BONDED
            || offset==frame.length) { frame=null; return; }
        byte[] packet;
        if (header) { packet=new byte[]{0,(byte)frame.length,(byte)(frame.length>>>8)}; header=false; }
        else {
            int length=Math.min(payload,frame.length-offset);
            packet=new byte[length+1]; packet[0]=1;
            System.arraycopy(frame,offset,packet,1,length); offset+=length;
        }
        frames.setValue(packet);
        if (!server.notifyCharacteristicChanged(approved,frames,false)) frame=null;
    }

    private void clearApproval() {
        approved=null; frame=null;
        if (consent!=null) { consent.dismiss(); consent=null; }
        if (camera!=null) { camera.setPreviewCallback(null); camera.release(); camera=null; }
    }

    private void stop(String message) {
        clearApproval(); receiver=null;
        if (advertiser!=null) advertiser.stopAdvertising(advertising);
        if (server!=null) {server.close(); server=null;}
        status.setText(message); button.setText("开启蓝牙摄像头");
    }

    @Override public void surfaceCreated(SurfaceHolder surface) {holder=surface;}
    @Override public void surfaceChanged(SurfaceHolder surface,int format,int width,int height) {}
    @Override public void surfaceDestroyed(SurfaceHolder surface) {holder=null; if (server!=null) stop("摄像头已关闭");}
    @Override protected void onStop() {if (server!=null) stop("摄像头已关闭"); super.onStop();}
}
