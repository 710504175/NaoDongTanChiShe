const { ccclass } = cc._decorator;

@ccclass
export default class NoLogo extends cc.Component {

    start() {
        this.scheduleOnce(() => {
            this._hideNativeSplash();
        }, 0.5);
    }
    
    private _hideNativeSplash() {
        if (CC_JSB) {
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                // 反射调用原生的隐藏方法
                jsb.reflection.callStaticMethod(
                    "org/cocos2dx/javascript/AppActivity",
                    "hideSplash",
                    "()V"
                );
            }
        }
    }
}
