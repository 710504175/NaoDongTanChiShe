import CursorManager from "./CursorManager"

const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu("TvBox/CursorRegister")
export default class CursorRegister extends cc.Component {

    @property(cc.Button)
    backBtn: cc.Button;

    @property({tooltip : "是否自动注册"})
    autoRegister: boolean = true;

    @property({tooltip : "是否为弹窗类型"})
    popup: boolean = false;

    @property({type : cc.Node, tooltip : "弹窗前游标注册Node"})
    popupPrevNode: cc.Node = null;

    @property({tooltip : "弹窗前游标注册Node的按钮索引"})
    popupPrevIndex: number = 0;

    @property({type : cc.Node, tooltip : "弹窗后又弹窗的Node"})
    popupNextNode: cc.Node = null;

    @property({type : [cc.Button], tooltip : "弹窗前游标注册Node的按钮索引"})
    popupPrevBackBtn: cc.Button = null;

    @property({tooltip : "延迟几秒开始注册"})
    delayRegister = 0;

    @property({tooltip : "是否在onEnable中注册"})
    registerOnEnable = false;

    @property({tooltip : "disable时是否自动注册上一节点"})
    registerPrevOnDisable = true;

    @property({type : [cc.Node], tooltip : "需要额外在前面添加的Node"})
    extraFrontBtns : Array<cc.Node> = new Array<cc.Node>();

    @property({type : [cc.Node], tooltip : "需要额外在后面添加的Node"})
    extraBehindBtns : Array<cc.Node> = new Array<cc.Node>();

    protected onLoad(): void {
        
    }

    protected onEnable(): void {
        if(this.popup && this.autoRegister){
            if(this.delayRegister == -1)
            {
                this.CheckAndRegister();
            }
            else
            {
                this.scheduleOnce(this.CheckAndRegister, this.delayRegister);
            }
        }
        if(this.registerOnEnable)
        {
            if(this.delayRegister == -1)
            {
                this.ManualRegister(0);
            }
            else
            {
                this.scheduleOnce(()=>{
                    this.ManualRegister(0);
                }, this.delayRegister);
            }
        }
    }

    start () {
        if(!this.popup && !this.registerOnEnable && this.autoRegister)
        {
            if(this.delayRegister == -1)
            {
                this.ManualRegister(0);
            }
            else
            {
                this.scheduleOnce(()=>{
                    this.ManualRegister(0);
                }, this.delayRegister);
            }
        }
    }

    protected onDisable(): void {
        if (this.popup && this.autoRegister && this.registerPrevOnDisable && cc.isValid(this.popupPrevNode)) {
            if(this.popupNextNode != null && cc.isValid(this.popupNextNode)){
                var prevCr = this.popupPrevNode.getComponent(CursorRegister);
                prevCr.popupNextNode = this.popupNextNode;
                var nextCr = this.popupNextNode.getComponent(CursorRegister);
                nextCr.popupPrevNode = this.popupPrevNode;
                nextCr.popupPrevIndex = this.popupPrevIndex;
                nextCr.popupPrevBackBtn = this.popupPrevBackBtn;
            }
            else
            {
                var prevCr = this.popupPrevNode.getComponent(CursorRegister);
                prevCr.popupNextNode = null;
                CursorManager.instance().registerNode(this.popupPrevNode, this.popupPrevIndex);
                if(cc.isValid(this.popupPrevBackBtn))
                {
                    CursorManager.instance().setBackButton(this.popupPrevBackBtn);
                }
            }
        }
    }

    ManualRegister(index : number){

        if(this.node.name.startsWith("Dots")){

        }
        CursorManager.instance().setExtraFrontButtons(this.extraFrontBtns);
        CursorManager.instance().setExtraBehindButtons(this.extraBehindBtns);
        CursorManager.instance().registerNode(this.node, index);
        if(cc.isValid(this.backBtn))
        {
            CursorManager.instance().setBackButton(this.backBtn);
        }
        if(this.node.name.startsWith("GameIn")){
            //CursorManager.instance().setBackButton(cc.find("Canvas/UI/顶部信息/顶部信息_单人/暂停").getComponent(cc.Button));
        }

    }

    CheckAndRegister(){
        var prevNode = CursorManager.instance().curRegisterNode;
        if(cc.isValid(prevNode)){
            var prevCr = prevNode.getComponent(CursorRegister);
            if(prevCr.popup){
                prevCr.popupNextNode = this.node;
            }
            this.popupPrevNode = prevNode;
            this.popupPrevIndex = CursorManager.instance().curIndex;
            this.popupPrevBackBtn = CursorManager.instance().backBtn;
            this.ManualRegister(0);
        }else{
            this.scheduleOnce(()=>{
                this.CheckAndRegister();
            }, 0.2);
        }
    }

}
