const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu("TvBox/SimulateClick")
export default class SimulateClick extends cc.Component {

    clickDown = false;

    onLoad () {
        var clickEventHandler = new cc.Component.EventHandler();
        clickEventHandler.target = this.node;
        clickEventHandler.component = 'SimulateClick';
        clickEventHandler.handler = 'SimulateClick';
        clickEventHandler.customEventData = '';
        var itemButton = this.node.getComponent(cc.Button);
        itemButton.clickEvents = [];
        itemButton.clickEvents.push(clickEventHandler);
    }
    
    SimulateClick () {
        if (!this.clickDown) {
            this.clickDown = true;
            this.node.dispatchEvent(new cc.Event(cc.Node.EventType.TOUCH_START, !1)),
            this.node.dispatchEvent(new cc.Event(cc.Node.EventType.TOUCH_END, !1)),
            this.scheduleOnce(() => { this.clickDown = false }, 0.1);
        }
    }

}
