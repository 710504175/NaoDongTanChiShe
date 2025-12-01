const { ccclass, property } = cc._decorator;
@ccclass
export default class LeaveGameEvent extends cc.Component {

    public static TVBOX_LEAVEGAMEPANEL : string = "tvbox_level_game_panel"

    @property(cc.Node)
    leavePanelNode: cc.Node;

    @property(cc.Button)
    btnYes: cc.Button;

    @property(cc.Button)
    btnNo: cc.Button;

    protected onLoad(): void {
        cc.systemEvent.on(LeaveGameEvent.TVBOX_LEAVEGAMEPANEL, this.showLeaveGamePanel, this);
    }

    btnNoCallback(): void {
        this.leavePanelNode.active = false;
    }

    btnYesCallback(): void {
        cc.game.end();
        // if (CC_JSB) {
        //     if (cc.sys.os == cc.sys.OS_ANDROID) {
        //         jsb.reflection.callStaticMethod(
    	// 			"org/cocos2dx/javascript/AppActivity",
        //             "exitApp",
        //             "()V"
        //         );
        //     }
        // }
    }

    public showLeaveGamePanel(){
        if (CC_JSB) {
            if (cc.sys.os == cc.sys.OS_ANDROID) {
                // 反射调用原生的方法
                if(jsb.reflection.callStaticMethod(
                    "org/cocos2dx/javascript/AppActivity",
                    "isHomeBackExit",
                    "()Z"
                )){
                    cc.game.end();
                }else{
                    if (this.leavePanelNode != null) {
                        this.leavePanelNode.active = true;
                    }
                }
            }
        }else{
            if (this.leavePanelNode != null) {
                this.leavePanelNode.active = true;
            }
        }
    }

}
