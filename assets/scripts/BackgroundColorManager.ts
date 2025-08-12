
import { _decorator, Color, Component, Node, Sprite } from 'cc';
import { clientEvent } from './framework/clientEvent';
import { Constants } from './framework/constants';
import { localConfig } from './localConfig';
const { ccclass, property } = _decorator;

/**
 * Predefined variables
 * Name = BackgroundColorManager
 * DateTime = Tue Aug 12 2025 22:57:51 GMT+0700 (Indochina Time)
 * Author = MoonMoon246
 * FileBasename = BackgroundColorManager.ts
 * FileBasenameNoExtension = BackgroundColorManager
 * URL = db://assets/scripts/BackgroundColorManager.ts
 * ManualUrl = https://docs.cocos.com/creator/3.4/manual/en/
 *
 */
 
@ccclass('BackgroundColorManager')
export class BackgroundColorManager extends Component {
    @property(Sprite)
    bg:Sprite;
    protected onEnable(): void {
        clientEvent.on(Constants.COLOR_BACKGROUND_UPDATE,this.updateColorBackground,this);
        this.updateColorBackground(localConfig.instance.selectColorBackGround);
    }

    protected onDisable(): void {
        clientEvent.off(Constants.COLOR_BACKGROUND_UPDATE,this.updateColorBackground,this);
    }

    updateColorBackground(hexString:string){
        console.log("updateColorBackground",hexString);
        this.bg.color = new Color(hexString);
    }
}

/**
 * [1] Class member could be defined like this.
 * [2] Use `property` decorator if your want the member to be serializable.
 * [3] Your initialization goes here.
 * [4] Your update function goes here.
 *
 * Learn more about scripting: https://docs.cocos.com/creator/3.4/manual/en/scripting/
 * Learn more about CCClass: https://docs.cocos.com/creator/3.4/manual/en/scripting/ccclass.html
 * Learn more about life-cycle callbacks: https://docs.cocos.com/creator/3.4/manual/en/scripting/life-cycle-callbacks.html
 */
