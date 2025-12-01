const { ccclass, property } = cc._decorator;

@ccclass
export default class GuideEvent extends cc.Component {

    public static TVBOX_FIRSTENTERMAIN : string = "tvbox_firstentermain"

    firstEnterMain: boolean;

    @property(cc.Node)
    public node_guide = null;

    protected onLoad(): void {
        cc.systemEvent.on(GuideEvent.TVBOX_FIRSTENTERMAIN, this.showFirstEnterGuide, this);
    }

    public showFirstEnterGuide(){
        this.scheduleOnce(function () {
            this.firstEnterMain = cc.sys.localStorage.getItem(GuideEvent.TVBOX_FIRSTENTERMAIN);
            if(this.firstEnterMain == null)
            {
                this.node_guide.active = true;
            }
        }, 0.3);
    }

    start() {

    }

    public backInputAction(): void {
        cc.sys.localStorage.setItem(GuideEvent.TVBOX_FIRSTENTERMAIN, false);
        this.node_guide.active = false;
    }

}
