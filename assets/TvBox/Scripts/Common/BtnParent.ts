const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu("TvBox/BtnParent")
export default class BtnParent extends cc.Component {

    @property(cc.Node)
    parentNode: cc.Node = null;

    @property
    isChange: boolean = false;
}
