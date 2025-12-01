/****************************************************************************
 Copyright (c) 2015-2016 Chukong Technologies Inc.
 Copyright (c) 2017-2018 Xiamen Yaji Software Co., Ltd.

 http://www.cocos2d-x.org

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in
 all copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.
 ****************************************************************************/
package org.cocos2dx.javascript;

import org.cocos2d.demo.BuildConfig;
import org.cocos2d.demo.R;
import org.cocos2dx.lib.Cocos2dxActivity;
import org.cocos2dx.lib.Cocos2dxGLSurfaceView;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.IntentFilter;
import android.database.Cursor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;

import android.content.Intent;
import android.content.res.Configuration;
import android.os.Handler;
import android.os.Message;
import android.util.Log;
import android.view.View;
import android.view.WindowManager;
import android.widget.FrameLayout;
import android.widget.ImageView;

import com.gitv.gdc.entity.BaseParams;
import com.gitv.gdc.manager.GdcManager;

public class AppActivity extends Cocos2dxActivity {


    private static Cocos2dxActivity sCocos2dxActivity;

    private static ImageView sSplashBgImageView = null;

    static String ActionName = "gitv.market.action.game.exit";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Workaround in
        // https://stackoverflow.com/questions/16283079/re-launch-of-activity-on-home-button-but-only-the-first-time/16447508
//        if (!isTaskRoot()) {
//            // Android launched another instance of the root activity into an existing task
//            // so just quietly finish and go away, dropping the user back into the activity
//            // at the top of the stack (ie: the last state of this task)
//            // Don't need to finish it again since it's finished in super.onCreate .
//            return;
//        }
        // DO OTHER INITIALIZATION BELOW
        SDKWrapper.getInstance().init(this);

        sCocos2dxActivity = this;
        showSplash();

        this.getGLSurfaceView().requestFocus();

        // true: 开启广播， false: 关闭广播
        if(BuildConfig.IS_BROADCAST)
        {
            TvBroadcastReceiver tvBroadcastReceiver = new TvBroadcastReceiver();
            IntentFilter intentFilter = new IntentFilter();
            intentFilter.addAction(ActionName);
            registerReceiver(tvBroadcastReceiver, intentFilter);
        }

        if(BuildConfig.IS_XIAPU){
            // 保持屏幕常亮
            WindowManager.LayoutParams params = getWindow().getAttributes(); // 设置 FLAG_KEEP_SCREEN_ON 标志，保持屏幕常亮
            params.flags |= WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON; // 更新 Window 的属性
            getWindow().setAttributes(params);
            String isFromThird = getIntent().getStringExtra("j_product_id");
            if("006".equals(isFromThird)){
                //来自游戏大厅跳转
            }else {
                //非来自游戏大厅跳转到详情页
                try {
                    Intent intent = new Intent("com.gitv.app.market.AppDetail");
                    intent.putExtra("appId", "1278");
                    intent.putExtra("appName", "猪队友");
                    startActivity(intent);
                }catch (Exception e){

                }
                new Handler().postDelayed(new Runnable() {
                    @Override
                    public void run() {
                        finish();
                    }
                }, 0);
            }
        }

        BaseParams baseParams = new BaseParams();
        String userId = "";
        Uri uri = Uri.parse("content://stbauthinfo/authentication/username");
        Cursor cursor =  getContentResolver().query(uri, null, null, null, null);
        if(cursor!=null) {
            while (cursor.moveToNext()) {
                userId = cursor.getString(2);
            }
            cursor.close();
        }
        baseParams.setStoreAppId(APPID);
        baseParams.setCpCode("148");
        baseParams.setCpName("银河-巨枫");
        //baseParams.setCpCode("172");
        //baseParams.setCpName("银河-辰圣");
        baseParams.setUserId(userId);
        baseParams.setPartnerCode("SAXYD");
        baseParams.setContext(this);
        baseParams.setDebugMode(true);
        GdcManager.getInstance().init(baseParams);
    }

    class TvBroadcastReceiver extends BroadcastReceiver{

        @Override
        public void onReceive(Context context, Intent intent) {
            String actionName = intent.getAction();
            if (actionName.equals(ActionName))
            {
                KillProcess();
            }
        }
    }

    @Override
    public Cocos2dxGLSurfaceView onCreateView() {
        Cocos2dxGLSurfaceView glSurfaceView = new Cocos2dxGLSurfaceView(this);
        // TestCpp should create stencil buffer
        glSurfaceView.setEGLConfigChooser(5, 6, 5, 0, 16, 8);
        SDKWrapper.getInstance().setGLSurfaceView(glSurfaceView, this);

        return glSurfaceView;
    }

    @Override
    protected void onResume() {
        super.onResume();
        SDKWrapper.getInstance().onResume();
    }

    @Override
    protected void onPause() {
    	GdcManager.getInstance().exitApp();

        super.onPause();
        SDKWrapper.getInstance().onPause();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
		SDKWrapper.getInstance().onDestroy();
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        SDKWrapper.getInstance().onActivityResult(requestCode, resultCode, data);
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        SDKWrapper.getInstance().onNewIntent(intent);
    }

    @Override
    protected void onRestart() {
        super.onRestart();
        SDKWrapper.getInstance().onRestart();
    }

    @Override
    protected void onStop() {
        super.onStop();
        SDKWrapper.getInstance().onStop();
        finish();
        //android.os.Process.killProcess(android.os.Process.myPid());
        //System.exit(0);// 这个方法可能会杀死一些游戏大厅，可注释
    }

    @Override
    public void onBackPressed() {
        SDKWrapper.getInstance().onBackPressed();
        super.onBackPressed();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        SDKWrapper.getInstance().onConfigurationChanged(newConfig);
        super.onConfigurationChanged(newConfig);
    }

    @Override
    protected void onRestoreInstanceState(Bundle savedInstanceState) {
        SDKWrapper.getInstance().onRestoreInstanceState(savedInstanceState);
        super.onRestoreInstanceState(savedInstanceState);
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        SDKWrapper.getInstance().onSaveInstanceState(outState);
        super.onSaveInstanceState(outState);
    }

    @Override
    protected void onStart() {
        SDKWrapper.getInstance().onStart();
        super.onStart();

        showSystemUI();

        GdcManager.getInstance().startApp();
    }

    /**
     * 去除沉浸式UI的提示
     */
    private void showSystemUI() {
        Handler mHandler = new Handler(){
            @Override
            public void handleMessage(Message msg) {
                super.handleMessage(msg);
                View decorView = getWindow().getDecorView();
                decorView.setSystemUiVisibility(
                        View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
            }
        };
        mHandler.sendEmptyMessageDelayed(0, 100);
    }

    /**
     * 杀死进程
     */
    public void KillProcess()
    {
        //android.os.Process.killProcess(android.os.Process.myPid());
        //System.exit(0);
        exitApp();
    }

    /**
     * 显示自己的Splash,图片名字为health_hint
     */
    private static void showSplash() {
        sSplashBgImageView = new ImageView(sCocos2dxActivity);
        sSplashBgImageView.setBackgroundColor(Color.WHITE);
        sSplashBgImageView.setBackgroundResource(R.mipmap.health_hint);
        sSplashBgImageView.setScaleType(ImageView.ScaleType.FIT_XY);
        sCocos2dxActivity.addContentView(sSplashBgImageView,
                new WindowManager.LayoutParams(
                        FrameLayout.LayoutParams.MATCH_PARENT,
                        FrameLayout.LayoutParams.MATCH_PARENT
                )
        );
    }

    /**
     * CC JS 调用的隐藏原生开屏背景的方法
     */
    public static void hideSplash() {
        sCocos2dxActivity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (sSplashBgImageView != null) {
                    sSplashBgImageView.setVisibility(View.GONE);
                }
            }
        });
    }

    public static boolean isHomeBackExit() {
        if(BuildConfig.IS_HOMEBACKEXIT) {
            return true;
        }
        return false;
    }

    public static void exitApp() {
        sCocos2dxActivity.moveTaskToBack(true);
    }

    /**
     * 测试广播是否注册成功
     */
    public static void testSendBroadcast()
    {
        Intent intent = new Intent(ActionName);
        sCocos2dxActivity.sendBroadcast(intent);
    }

}
