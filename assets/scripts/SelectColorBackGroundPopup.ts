
import { _decorator, Button, Component, EditBox, Node } from 'cc';
import { Constants } from './framework/constants';
import { localConfig } from './localConfig';
import { clientEvent } from './framework/clientEvent';
import { BasePopup } from './common/basePopup';
const { ccclass, property } = _decorator;

/**
 * Predefined variables
 * Name = SelectColorBackGroundPopup
 * DateTime = Tue Aug 12 2025 23:08:27 GMT+0700 (Indochina Time)
 * Author = MoonMoon246
 * FileBasename = SelectColorBackGroundPopup.ts
 * FileBasenameNoExtension = SelectColorBackGroundPopup
 * URL = db://assets/scripts/SelectColorBackGroundPopup.ts
 * ManualUrl = https://docs.cocos.com/creator/3.4/manual/en/
 *
 */
 
@ccclass('SelectColorBackGroundPopup')
export class SelectColorBackGroundPopup extends BasePopup {
    @property(EditBox)
    txtColor:EditBox;

    @property(Button)
    btnOK:Button;


    public onEnable(): void {
        super.onEnable();
        this.btnOK.node.on(Constants.CLICK,this.touchChangeColorBackground,this);        
    }

    public onDisable(): void {
        super.onDisable();        
        this.btnOK.node.off(Constants.CLICK,this.touchChangeColorBackground,this);
    }

    touchChangeColorBackground(){
        let str:string = this.txtColor.string.substring(1,this.txtColor.string.length);
        if(str.length == 6){
            if(this.checkHexString(str)){
                localConfig.instance.selectColorBackGround = str;
                clientEvent.dispatchEvent(Constants.COLOR_BACKGROUND_UPDATE,str);
                this.hidePopup_Finished();
            }
        }
    }

    checkHexString(str){
        let regexp = /^[0-9a-fA-F]+$/;

        if (regexp.test(str)) {
            return true;
        }
        else {
            return false;
        }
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
