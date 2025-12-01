
import CursorNavigation from "./CursorNavigation";
import NoFocus from "./NoFocus"
import InputUtil, { InputKeyCode } from "./InputUtil";
import GuideEvent from "./Common/GuideEvent";
import LeaveGameEvent from "./Common/LeaveGameEvent";
import CursorRegister from "./CursorRegister";
import BtnParent from "./Common/BtnParent";

const {ccclass, property} = cc._decorator;
export enum inputKeyCode {
    left = 1000,
    right = 1001,
    up = 1003,
    down = 1004,
    enter = 13,
    enter2 = 1005,
    quit = 6
}

@ccclass
export default class CursorManager extends cc.Component {

    private static _instance = null;

    public static instance(): CursorManager{
        if(this._instance == null)
        {
            this._instance = cc.find("CursorManager").getComponent(CursorManager);
        }
        return CursorManager._instance;
    };

    @property(cc.Prefab)
    cursorPrefab: cc.Prefab;

    @property(cc.Node)
    cursorNode: cc.Node;

    curInputKey: number = null;

    @property
    curRegisterNode: cc.Node = null;

    @property
    registerName: string;

    @property
    isWork: boolean = false;

    @property
    isDelayWork: boolean = false;

    @property([cc.Button])
    btnList: Array<cc.Button> = new Array<cc.Button>();

    @property([cc.Button])
    btnFrontList: Array<cc.Button> = new Array<cc.Button>();

    @property([cc.Button])
    btnBehindList: Array<cc.Button> = new Array<cc.Button>();
    
    @property
    curIndex: number = -1;

    @property
    curBtn: cc.Button = null;

    @property
    backBtn: cc.Button = null;

    @property([cc.Node])
    btnFrontListNode: Array<cc.Node> = new Array<cc.Node>();

    @property([cc.Node])
    btnBehindListNode: Array<cc.Node> = new Array<cc.Node>();
    
    workFalseName = "";

    selectNode: cc.Node = null;

    gameBgOffsetX: cc.Vec2 = cc.v2(0, 0);

    gameBgOffsetY: cc.Vec2 = cc.v2(0, 0);

    onLoad () {
        cc.game.addPersistRootNode(this.node);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this.onKeyDown, this);
        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_UP, this.onKeyUp, this);
    }

    start () {
    }

    update (dt) {

    }

    registerNode(node: cc.Node, index: number)
    {
        this.init();
        if(!this.checkRegisterNode(node))
        {
            return;
        }
        this.curRegisterNode = node;
        this.registerName = this.curRegisterNode.name;
        if(this.registerName == "Node_Bottom_Atk")
        {
            cc.systemEvent.emit(GuideEvent.TVBOX_FIRSTENTERMAIN)
        }

        // 更新额外加入的按钮
        this.updateExtraFrontBtn();
        this.updateExtraBehindBtn();

        // 加入前部额外按钮，不筛选
        this.btnFrontList.forEach((element)=>{
            this.btnList.push(element)
        });
        // 对nodeBtnList进行筛选
        this.curRegisterNode.getComponentsInChildren(cc.Button).forEach((element)=>{
            if(this.checkButtonNode(element))
            {
                this.btnList.push(element)
            }
        })
        // 加入后部额外按钮，不筛选
        this.btnBehindList.forEach((element)=>{
            this.btnList.push(element)
        });

        if(index >= this.btnList.length)
        {
            index = this.btnList.length - 1;
        }
        if(index < 0){
        	index = 0;
        }
        this.changeCursor(index);
    }

    registerNodeByButton(node: cc.Node, nodeBtnList: Array<cc.Button>)
    {
        this.init();
        if(!this.checkRegisterNode(node))
        {
            return;
        }
        this.curRegisterNode = node;
        this.registerName = this.curRegisterNode.name;
        // 对nodeBtnList进行筛选
        nodeBtnList.forEach((element)=>{
            if(this.checkButtonNode(element))
            {
                this.btnList.push(element)
            }
        })
        this.changeCursor(0);
    }

    setBackButton(button: cc.Button)
    {
        this.backBtn = button;
    }

    setExtraFrontButtons(nodeBtnList: Array<cc.Node>)
    {
        this.btnFrontListNode = nodeBtnList;
        this.updateExtraFrontBtn();
    }

    updateExtraFrontBtn(){
        this.btnFrontList = [];
        for(var i = 0; i<this.btnFrontListNode.length; i++){
            var node = this.btnFrontListNode[i];
            node.getComponentsInChildren(cc.Button).forEach((element)=>{
                if(this.checkButtonNode(element)){
                    this.btnFrontList.push(element);
                }
            })
        }
    }

    setExtraBehindButtons(nodeBtnList: Array<cc.Node>)
    {
        this.btnBehindListNode = nodeBtnList;
        this.updateExtraBehindBtn();
    }

    updateExtraBehindBtn(){
        this.btnBehindList = [];
        for(var i = 0; i<this.btnBehindListNode.length; i++){
            var node = this.btnBehindListNode[i];
            node.getComponentsInChildren(cc.Button).forEach((element)=>{
                if(this.checkButtonNode(element)){
                    this.btnBehindList.push(element);
                }
            })
        }
    }

    onKeyDown(event: cc.Event.EventKeyboard): void {
        if (this.curInputKey != null)
            return;
        this.curInputKey = event.keyCode
        if(this.isWork && cc.isValid(this.curBtn)){
            
            if(InputUtil.IsUpDown(this.curInputKey))
            {
                this.calNavigationCursor(0);
            }
            else if(InputUtil.IsDownDown(this.curInputKey))
            {
                this.calNavigationCursor(1);
            }
            else if(InputUtil.IsLeftDown(this.curInputKey))
            {
                this.calNavigationCursor(2);
            }
            else if(InputUtil.IsRightDown(this.curInputKey))
            {
                this.calNavigationCursor(3);
            }
            else if(InputUtil.IsOkDown(this.curInputKey))
            {
                if (cc.isValid(this.curBtn)) {
                    if(this.curBtn.constructor === cc.Button)
                    {
                        if(this.curBtn.interactable && this.checkButtonParent(this.curBtn)){
                            (<cc.Button>this.curBtn).clickEvents.forEach(element => {
                                if(element instanceof Function){
                                    element()
                                }
                                else{
                                    element.emit([this.curBtn, element.customEventData]);
                                }
                            });
                        }
                    }
                    else if(this.curBtn.constructor === cc.Toggle)
                    {
                        (<cc.Toggle>this.curBtn).isChecked = !(<cc.Toggle>this.curBtn).isChecked;
                        (<cc.Toggle>this.curBtn).checkEvents.forEach(element => {
                            element.emit([this.curBtn, element.customEventData]);
                        });
                    }
                }
            }
            else if(InputUtil.IsBackDown(this.curInputKey))
            {
                if(this.curRegisterNode.name == "MainMenu")
                {
                    cc.systemEvent.emit(LeaveGameEvent.TVBOX_LEAVEGAMEPANEL);
                }
                if (cc.isValid(this.backBtn)) {
                    this.backBtn.clickEvents.forEach(element => {
                        if(element instanceof Function){
                            element()
                        }
                        else{
                            element.emit([this.backBtn, element.customEventData]);
                        }
                    });
                }
            }
            else if(InputUtil.IsNumDown(this.curInputKey, InputKeyCode.num1))
            {
                
            }
        }
        else
        {
            // 没有Btn按钮的情况下，只响应返回键
            switch (event.keyCode) {
                case cc.macro.KEY.escape: 
                case cc.macro.KEY.backspace:
                case inputKeyCode.quit: 
                    if (cc.isValid(this.backBtn)) {
                        this.backBtn.clickEvents.forEach(element => {
                            if(element instanceof Function){
                                element()
                            }
                            else{
                                element.emit([this.backBtn, element.customEventData]);
                            }
                        });
                    }
                    break;
            }
        }
    }

    onKeyUp(event: cc.Event.EventKeyboard): void {
        this.curInputKey = null;
        if(cc.isValid(this.curBtn)){

        }
    }

    /**
     * 
     * @param dirKey 方向键(0-3,分别表示上下左右)
     */
    calNavigationCursor(dirKey : number)
    {
        var navigation = this.curBtn.node.getComponent(CursorNavigation);
        if(navigation != null)
        {
            let nextIndex = this.curIndex;
            let navigationStrs = new Array<string>();
            if(dirKey == 0)
            {
                navigationStrs = navigation.Up;
            }
            else if(dirKey == 1)
            {
                navigationStrs = navigation.Down;
            }
            else if(dirKey == 2)
            {
                navigationStrs = navigation.Left;
            }
            else if(dirKey == 3)
            {
                navigationStrs = navigation.Right;
            }

            for(let j = 0; j<navigationStrs.length; j++){
                let elementStr = navigationStrs[j];
                if(elementStr.startsWith("Call:")){
                    let param = elementStr.split(":");
                    let methodName = param[1];
                    let index = 0;
                    if(param.length > 2){
                        index = parseInt(param[2]);
                    }
                    if(methodName == "registerSkinShopTop")
                    {
                        this.registerSkinShopTop(index);
                    }
                    else if(methodName == "registerSkinShopContent")
                    {

                    }
                    return;
                }else if(elementStr == "Index"){
                    this.calNextIndex(dirKey);
                    return;
                }

                let isFind = false;
                for(let i = 0; i<this.btnList.length; i++)
                {
                    if(this.btnList[i].node.name == elementStr)
                    {
                        isFind = true;
                        nextIndex = i;
                        break;
                    }
                }
                if(isFind)
                {
                    break;
                }
            }
            this.changeCursor(nextIndex);
        }
        else
        {
            this.calNextIndex(dirKey);
        }
    }

    calNextIndex(dirKey: number){
        if(this.curRegisterNode.name.startsWith("MapBoxTest")){
            var findIndex = this.curIndex;
            var pCur = this.getRealPos(this.curBtn.node);
            var distance = 9999;
            if(dirKey == 0){
                for(var i = 0; i<this.btnList.length; i++){
                    var pBtn = this.getRealPos(this.btnList[i].node);
                    var tempDis =  pBtn.sub(pCur).mag();
                    var distanceX = Math.abs(pBtn.x - pCur.x);
                    var distanceY = Math.abs(pBtn.y - pCur.y);
                    if(pBtn.y > pCur.y && distanceY >= distanceX && tempDis > 0 && tempDis < distance){
                        distance = tempDis;
                        findIndex = i;
                    }
                }
            }else if(dirKey == 1){
                for(var i = 0; i<this.btnList.length; i++){
                    var pBtn = this.getRealPos(this.btnList[i].node);
                    var tempDis =  pBtn.sub(pCur).mag();
                    var distanceX = Math.abs(pBtn.x - pCur.x);
                    var distanceY = Math.abs(pBtn.y - pCur.y);
                    if(pBtn.y < pCur.y && distanceY >= distanceX && tempDis > 0 && tempDis < distance){
                        distance = tempDis;
                        findIndex = i;
                    }
                }
            }else if(dirKey == 2){
                for(var i = 0; i<this.btnList.length; i++){
                    var pBtn = this.getRealPos(this.btnList[i].node);
                    var tempDis =  pBtn.sub(pCur).mag();
                    var distanceX = Math.abs(pBtn.x - pCur.x);
                    var distanceY = Math.abs(pBtn.y - pCur.y);
                    if(pBtn.x < pCur.x && distanceX >= distanceY && tempDis > 0 && tempDis < distance){
                        distance = tempDis;
                        findIndex = i;
                    }
                }
            }else if(dirKey == 3){
                for(var i = 0; i<this.btnList.length; i++){
                    var pBtn = this.getRealPos(this.btnList[i].node);
                    var tempDis =  pBtn.sub(pCur).mag();
                    var distanceX = Math.abs(pBtn.x - pCur.x);
                    var distanceY = Math.abs(pBtn.y - pCur.y);
                    if(pBtn.x > pCur.x && distanceX >= distanceY && tempDis > 0 && tempDis < distance){
                        distance = tempDis;
                        findIndex = i;
                    }
                }
            }
            this.changeCursor(findIndex);
            return;
        }
		if(this.curRegisterNode.name == "BagTest"){
            var MaxNum = 7
            var tempIndex = this.curIndex;
            if(dirKey == 0){
                tempIndex = this.curIndex - MaxNum;
                if (tempIndex < 0) {
                    return;
                }
            }else if(dirKey == 1){
                tempIndex = this.curIndex + MaxNum;
                if(tempIndex >= this.btnList.length){
                    return;
                }

            }else if(dirKey == 2){
                if(this.curIndex % MaxNum == 0){
                    return;
                }
                tempIndex = this.curIndex - 1;
            }else if(dirKey == 3){
                if(this.curIndex % MaxNum == (MaxNum - 1) || this.curIndex == (this.btnList.length - 1)){
                    return;
                }
                tempIndex = this.curIndex + 1;
            }
            this.changeCursor(tempIndex);
            return;
        }
        var tempIndex = this.curIndex;
        if(dirKey == 1 || dirKey == 3)
        {
            tempIndex = this.curIndex + 1;
            if(tempIndex >= this.btnList.length)
            {
                tempIndex = this.btnList.length - 1;
            }
        }
        else if(dirKey == 0 || dirKey == 2)
        {
            tempIndex = this.curIndex - 1;
            if(tempIndex < 0)
            {
                tempIndex = 0;
            }
        }
        this.changeCursor(tempIndex);
    }

    /**
     * 切换游标到指定index上
     * @param index 
     * @returns 
     */
    changeCursor(index: number) {
        if(this.btnList.length == 0)
        {
            this.isWork = false;
            this.workFalseName = this.registerName;
            setTimeout(()=>{
                if(this.workFalseName == this.registerName){
                    this.isDelayWork = false;
                }
            }, 200);
            this.checkCursorNode();
            this.cursorNode.active = false;
            this.curBtn = null;
            return;
        }
        else
        {
            this.isWork = true;
            this.isDelayWork = true;
            this.checkCursorNode();
            this.cursorNode.active = true;
        }
        if(index == this.curIndex)
        {
            return;
        }

        if(this.registerName == "BagTest"){
            if(index  % 7 == 0){
                index = index + this.gameBgOffsetX.x;
            }
            if((index + 1) % 7 == 0){
                index = index - this.gameBgOffsetX.y;
            }
            if(index < this.gameBgOffsetY.y * 7) {
                index = index + this.gameBgOffsetY.x * 7;
            }
            if(index > this.btnList.length - this.gameBgOffsetY.y * 7) {
                index = index - this.gameBgOffsetY.x * 7;
            }
        }

        this.curIndex = index;
        this.curBtn = this.btnList[this.curIndex];
        this.checkCursorNode();
        this.cursorNode.setParent(this.curBtn.node);
        this.cursorNode.setPosition((0.5 - this.curBtn.node.anchorX) * this.curBtn.node.width, (0.5 - this.curBtn.node.anchorY) * this.curBtn.node.height);

        if(this.curBtn.node.getComponent(BtnParent) != null){
            let btnParentNode = this.curBtn.node.getComponent(BtnParent).node;
            this.cursorNode.setParent(this.curBtn.node.getComponent(BtnParent).parentNode);

            if(this.curBtn.node.getComponent(BtnParent).isChange){
                this.cursorNode.setPosition(0, 0, 0);
            }else{
                this.cursorNode.setPosition(this.cursorNode.parent.convertToNodeSpaceAR(btnParentNode.parent.convertToWorldSpaceAR(btnParentNode.position)) );
            }
        }

        if(this.registerName == "shuaxinNode"){
            this.fixScale(this.cursorNode);
        }else{
            this.cursorNode.scale = 1;
        }

        if (this.registerName == "zhenrong" && this.curBtn.node.name.startsWith("MonsterIcon")) {
            this.scrollZhenRong();
        } else if (this.registerName == "taskView" && this.curBtn.node.name.startsWith("New")) {
            this.scrollTaskView();
        }
    }
    
    private checkCursorNode()
    {
        if(!cc.isValid(this.cursorNode))
        {
            this.cursorNode = cc.instantiate(this.cursorPrefab);
        }
    }

    private checkRegisterNode(node : cc.Node): boolean{
        if(cc.isValid(node))
        {
            return true;
        }
        this.isWork = false;
        this.isDelayWork = false;
        return false;
    }

    private getRealPos(pNode : cc.Node): cc.Vec3{
        var pos = pNode.convertToWorldSpaceAR(cc.v3(0, 0, 0));
        // var pos = pNode.position;
        // pos = cc.v3(pos.x + (0.5 - pNode.anchorX) * pNode.width, pos.y + (0.5 - pNode.anchorY) * pNode.height, pos.z);
        return pos;
    }

    /***
     * 检查是否为有效Button
     */
    private checkButtonNode(button : cc.Button): boolean
    {
        if(button.enabled && button.node.active && button.node.getComponent(NoFocus) == null && this.checkButtonParent(button))
        {
            return true;
        }
        return false;
    }

    checkStrList: string[] = ["Canvas", "CSCanvas", "UIRoot"]

    private checkButtonParent(button : cc.Button): boolean
    {
        var result = true;
        var parentNode = button.node;
        while(true)
        {  
            
            if(parentNode == null || this.checkStrList.includes(parentNode.name) )
            {
                break;
            }
            if(!parentNode.active)
            {
                result = false;
                break;
            }
            parentNode = parentNode.parent;
        }
        return result;
    }

    private fixScale(fixNode : cc.Node)
    {
        var parentNode = fixNode;
        var pScaleX = 1, pScaleY = 1;
        while(true)
        {
            if(parentNode == null || this.checkStrList.includes(parentNode.name))
            {
                break;
            }
            pScaleX = parentNode.scaleX * pScaleX;
            pScaleY = parentNode.scaleY * pScaleY;
            parentNode = parentNode.parent;
        }
        fixNode.scaleX = fixNode.scaleX / pScaleX;
        fixNode.scaleY = fixNode.scaleY / pScaleY;
    }

    // 上下滚动
    private scrollZhenRong()
    {
        var itemNode = this.curBtn.node.parent;
        var contentNode = itemNode.parent;
        var viewNode = contentNode.parent;

        var contentChildrenHeight = Math.abs(contentNode.children[contentNode.childrenCount - 1].position.y - contentNode.children[0].position.y);
        var curChildOffsetHeight = Math.abs(itemNode.position.y - contentNode.children[0].position.y);

        var contentDefaultHeight = 0;

        if(contentChildrenHeight == 0){
            contentNode.setPosition(contentNode.position.x, contentDefaultHeight);
        }
        else if(contentNode.height < viewNode.height){
            contentNode.setPosition(contentNode.position.x, contentDefaultHeight);
        }
        else
        {
            contentNode.setPosition(contentNode.position.x, curChildOffsetHeight / contentChildrenHeight * (contentNode.height - viewNode.height) + contentDefaultHeight);
        }

    }

    // 左右滚动
    private scrollTaskView()
    {
        var itemNode = this.curBtn.node.parent;
        var contentNode = itemNode.parent;
        var viewNode = contentNode.parent;

        var contentChildrenHeight = Math.abs(contentNode.children[contentNode.childrenCount - 1].position.x - contentNode.children[0].position.x);
        var curChildOffsetHeight = Math.abs(itemNode.position.x - contentNode.children[0].position.x);

        var contentDefaultHeight = 230;

        if(contentChildrenHeight == 0){
            contentNode.setPosition(contentDefaultHeight, contentNode.position.y);
        }
        else if(contentNode.width < viewNode.width){
            contentNode.setPosition(contentDefaultHeight, contentNode.position.y);
        }
        else
        {
            contentNode.setPosition(-curChildOffsetHeight / contentChildrenHeight * (contentNode.width - viewNode.width) + contentDefaultHeight, contentNode.position.y);
        }
    }


    init()
    {
        //this.curInputKey = null;
        this.curIndex = -1;
        this.curBtn = null;
        this.backBtn = null;
        this.btnList = new Array<cc.Button>();
    }

    refresh()
    {
        let tempBtn = this.backBtn;

        this.registerNode(this.curRegisterNode, this.curIndex);
        if(cc.isValid(tempBtn))
        {
            CursorManager.instance().setBackButton(tempBtn);
        }
    }

    registerGameIn(index){
        var registerNextNode = cc.find("Canvas/GameIn");
        if(cc.isValid(registerNextNode)){
            registerNextNode.getComponent(CursorRegister).ManualRegister(index);
        }
    }

    registerHomeMiddle(index){
        var registerNextNode = cc.find("Canvas/shangdian");
        if(!cc.isValid(registerNextNode) || !registerNextNode.active){
            registerNextNode = cc.find("Canvas/jinhuaNode");
        }
        if(!cc.isValid(registerNextNode) || !registerNextNode.active){
            registerNextNode = cc.find("Canvas/zhangjieNode");
        }
        if(!cc.isValid(registerNextNode) || !registerNextNode.active){
            registerNextNode = cc.find("Canvas/chouka");
        }
        if(cc.isValid(registerNextNode)){
            registerNextNode.getComponent(CursorRegister).ManualRegister(index);
        }
    }

    registerSkinShopTop(index){
        var registerNextNode = cc.find("Canvas/skinShop");
        if(cc.isValid(registerNextNode)){
            registerNextNode.getComponent(CursorRegister).ManualRegister(index);
        }
    }

    CheckNodeIsWork(node){
        var tempBtnList = new Array<cc.Button>;
        node.getComponentsInChildren(cc.Button).forEach((element)=>{
            if(this.checkButtonNode(element))
            {
                tempBtnList.push(element)
            }
        })
        if(tempBtnList.length == 0){
            return false;
        }
        return true
    }

    onKeyRingInput(keyType): void {
        if(keyType == 6 && this.curInputKey != null){
            this.unschedule(this.resetInputKey);
            this.curInputKey = null;
            return;
        }
        if(keyType == 6 && this.curInputKey == null){
            return;
        }
        if(this.curInputKey != null){
            return;
        }
        this.curInputKey = keyType;
        this.unschedule(this.resetInputKey);
        this.scheduleOnce(this.resetInputKey, 0.5);
        if(this.isWork && cc.isValid(this.curBtn)){
            
            if(this.curInputKey == 0)
            {
                this.calNavigationCursor(0);
            }
            else if(this.curInputKey == 1)
            {
                this.calNavigationCursor(1);
            }
            else if(this.curInputKey == 2)
            {
                this.calNavigationCursor(2);
            }
            else if(this.curInputKey == 3)
            {
                this.calNavigationCursor(3);
            }
            else if(this.curInputKey == 4)
            {
                if (cc.isValid(this.curBtn)) {
                    if(this.curBtn.constructor === cc.Button)
                    {
                        if(this.curBtn.interactable && this.checkButtonParent(this.curBtn)){
                            (<cc.Button>this.curBtn).clickEvents.forEach(element => {
                                element.emit([this.curBtn, element.customEventData]);
                            });
                        }
                    }
                    else if(this.curBtn.constructor === cc.Toggle)
                    {
                        (<cc.Toggle>this.curBtn).isChecked = !(<cc.Toggle>this.curBtn).isChecked;
                        (<cc.Toggle>this.curBtn).checkEvents.forEach(element => {
                            element.emit([this.curBtn, element.customEventData]);
                        });
                    }

                }
            }
            else if(this.curInputKey == 5)
            {
                if(this.curRegisterNode.name == "MainMenu")
                {
                    cc.systemEvent.emit(LeaveGameEvent.TVBOX_LEAVEGAMEPANEL);
                }
                if (cc.isValid(this.backBtn)) {
                    this.backBtn.clickEvents.forEach(element => {
                        element.emit([this.backBtn, element.customEventData]);
                    });
                }
            }
            else if(InputUtil.IsNumDown(this.curInputKey, InputKeyCode.num1))
            {

            }
        }
        else
        {
            if(this.curInputKey == 5 || this.curInputKey == 7){
                if (cc.isValid(this.backBtn)) {
                    this.backBtn.clickEvents.forEach(element => {
                        element.emit([this.backBtn, element.handler]);
                    });
                }
            }
        }
    }

    resetInputKey(){
        this.curInputKey = null;
    }
}
