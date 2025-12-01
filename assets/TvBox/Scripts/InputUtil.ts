const {ccclass, property} = cc._decorator;

export enum InputKeyCode {
    left = 1000,
    right = 1001,
    up = 1003,
    down = 1004,
    enter = 13,
    enter2 = 1005,
    quit = 6,
    num0 = 48,
    num1 = 49,
    num2 = 50,
    num3 = 51,
    num4 = 52,
    num5 = 53,
    num6 = 54,
    num7 = 55,
    num8 = 56,
    num9 = 57,
}

@ccclass
export default class InputUtil extends cc.Component {


    public static IsUpDown(keyCode : number): boolean
    {
        if(keyCode == cc.macro.KEY.up || keyCode == InputKeyCode.up)
        {
            return true;
        }
        return false;
    }

    public static IsDownDown(keyCode : number): boolean
    {
        if(keyCode == cc.macro.KEY.down || keyCode == InputKeyCode.down)
        {
            return true;
        }
        return false;
    }

    public static IsLeftDown(keyCode : number): boolean
    {
        if(keyCode == cc.macro.KEY.left || keyCode == InputKeyCode.left)
        {
            return true;
        }
        return false;
    }

    public static IsRightDown(keyCode : number): boolean
    {
        if(keyCode == cc.macro.KEY.right || keyCode == InputKeyCode.right)
        {
            return true;
        }
        return false;
    }

    public static IsOkDown(keyCode : number): boolean
    {
        if(keyCode == cc.macro.KEY.enter || keyCode == cc.macro.KEY.y || keyCode == InputKeyCode.enter || keyCode == InputKeyCode.enter2)
        {
            return true;
        }
        return false;
    }

    public static IsBackDown(keyCode : number): boolean
    {
        if(keyCode == cc.macro.KEY.escape || keyCode == cc.macro.KEY.backspace || keyCode == InputKeyCode.quit)
        {
            return true;
        }
        return false;
    }

    public static IsNumDown(keyCode : number, num : InputKeyCode): boolean
    {
        if(keyCode == num)
        {
            return true;
        }
        return false;
    }


}
