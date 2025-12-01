import CursorNavigation from "../CursorNavigation";

const { ccclass, property } = cc._decorator;//装饰器
@ccclass//cocos识别类
//export default:其他类进行调用
export default class Summary extends cc.Component {

    IsOk: boolean;

    onHelp(): void{

        var clickEventHandler = new cc.Component.EventHandler();
        clickEventHandler.target = this.node;
        clickEventHandler.component = 'LevelLayer';
        clickEventHandler.handler = 'gotoLevel';
        clickEventHandler.customEventData = '';
        var itemButton = this.node.getComponent(cc.Button);
        itemButton.clickEvents = [];
        itemButton.clickEvents.push(clickEventHandler);

        if (this.IsOk) {
            // 触发连点逻辑
            this.IsOk = false;
            this.unscheduleAllCallbacks();
        } else {
            this.IsOk = true;
            this.scheduleOnce(() => {
                // 触发单点逻辑
                this.IsOk = false;
            }, 0.2);
        }

        // 转化为世界坐标，原点在屏幕左下角（和触摸一个坐标系）
        // var p = node.convertToWorldSpaceAR(cc.v2(0, 0));

        // if (!this.clickSound) {
        //     this.clickSound = true;
        //     this.sound.node.dispatchEvent(new cc.Event(cc.Node.EventType.TOUCH_START, !1)),
        //         this.sound.node.dispatchEvent(new cc.Event(cc.Node.EventType.TOUCH_END, !1)),
        //         this.scheduleOnce(() => { this.clickSound = false }, 0.1);
        // }

        // console.log("PTDEBUG : 物理引擎设置");
        //var manager = cc.director.getPhysicsManager();
        // 开启物理步长的设置
        //manager.enabledAccumulator = true;
        // 物理步长，默认 FIXED_TIME_STEP 是 1/60
        //manager.FIXED_TIME_STEP = 1 / 45;
        // 每次更新物理系统处理速度的迭代次数，默认为 10
        //manager.VELOCITY_ITERATIONS = 8;
        // 每次更新物理系统处理位置的迭代次数，默认为 10
        //manager.POSITION_ITERATIONS = 8;

    }

    //初始化调用
    protected onLoad(): void {

    }
    protected onEnable(): void {

    }
    
    //初始化调用
    // protected start(): void {
    //     Debug.LogError("start");

    //     ///节点常用属性方法
    //     //获得子节点
    //     this.node.children[0];
    //     this.node.getChildByName("child2");
    //     cc.find("Canvas/Main Camera")
    //     //获得父节点
    //     this.node.getParent();
    //     this.node.setParent(null);
    //     //移除所有的子节点
    //     this.node.removeAllChildren();
    //     //移除某个子节点
    //     this.node.removeChild(null);
    //     //从父节点中移除掉
    //     this.node.removeFromParent();

    //     //访问位置
    //     this.node.setPosition(3, 4);
    //     this.node.setPosition(cc.v2(3, 4));
    //     //旋转
    //     this.node.rotation = 90;
    //     //缩放
    //     this.node.scale = 2;
    //     //锚点
    //     this.node.setAnchorPoint(4, 5);
    //     //颜色
    //     this.node.color = cc.Color.CYAN;

    //     //节点开关
    //     this.node.active = false;
    //     //组件开关
    //     this.enabled = false;

    //     //获取组件
    //     let sprite = this.getComponent(cc.Sprite);
    //     let sprites = this.getComponentsInChildren(cc.Sprite);

    //     //创建节点
    //     let newNode = new cc.Node("newNode");
    //     //添加组件
    //     newNode.addComponent(cc.Sprite);

    //     //实例化预设体
    //     let nodePre = cc.instantiate(this.pre);
    //     nodePre.setParent(this.node);

    //     //加载资源
    //     let self = this;
    //     cc.loader.loadRes("img_select_finger", cc.SpriteFrame, function (error, sp) {
    //         self.getComponent(cc.Sprite).spriteFrame = sp;
    //     });
    //     cc.loader.loadRes("atlas", cc.SpriteAtlas, function (error, atlas: cc.SpriteAtlas) {
    //         self.getComponent(cc.Sprite).spriteFrame = atlas.getSpriteFrame("spriteName");
    //     });

    //     //加载场景
    //     cc.director.loadScene("ingame", function () {
    //         //进入新场景操作
    //     });
    //     //预加载
    //     cc.director.preloadScene("ingame", function () {
    //         //场景加载到内存,但是没有切换
    //         cc.director.loadScene("ingame");
    //     });

    //     //节点切换场景不销毁
    //     cc.game.addPersistRootNode(this.node);
    //     cc.game.removePersistRootNode(this.node);

    //     //鼠标监听
    //     this.node.on(cc.Node.EventType.MOUSE_DOWN, function (event) {
    //         Debug.LogError("鼠标按下了" + event.getLocation());
    //         if (event.getButton() == cc.Event.EventMouse.BUTTON_LEFT) { }
    //     });
    //     //键盘监听
    //     this.node.off(cc.Node.EventType.MOUSE_DOWN);
    //     cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, function (event) {
    //         Debug.LogError(event.keycode);
    //         if (event.keycode == cc.macro.KEY.left) { }
    //     });
    //     //触摸事件
    //     this.node.on(cc.Node.EventType.TOUCH_START, function (event) {
    //         Debug.LogError("触摸" + event.getID());
    //         self.node.emit("event1");
    //         self.node.dispatchEvent(new cc.Event.EventCustom("event1", true));
    //     });

    //     //监听自定义事件
    //     this.node.on("event1", function (event) { });
    //     let btn = new cc.Button;
    //     btn.clickEvents[0].emit([]);

    //cc.game.on(cc.game.EVENT_HIDE, this.androidBroadcastCallback, this);
    // cc.game.on(cc.game.EVENT_SHOW, this.androidBroadcastCallback, this);

    //##property属性设置
    // @property(cc.Integer)
    // value: number = 0;
    // @property(String)
    // str: string = "";
    // @property()
    // active: boolean = false;

    // setTimeout(function () {
    //
    // }, 300);

    // }
    //每一帧调用
    protected update(dt: number): void {

    }
    protected lateUpdate(dt: number): void {

    }
    protected onDisable(): void {

    }

    //销毁时调用
    protected onDestroy(): void {

    }




}
