const {ccclass, property, menu} = cc._decorator;

@ccclass
@menu("TvBox/CursorNavigation")
export default class CursorNavigation extends cc.Component {

    @property([cc.String])
    Up: Array<string> = new Array<string>();

    @property([cc.String])
    Down: Array<string> = new Array<string>();

    @property([cc.String])
    Left: Array<string> = new Array<string>();

    @property([cc.String])
    Right: Array<string> = new Array<string>();

}
