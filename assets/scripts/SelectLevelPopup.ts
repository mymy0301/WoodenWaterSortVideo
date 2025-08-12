
import { _decorator, Button, Component, EditBox, Node } from 'cc';
import { BasePopup } from './common/basePopup';
import { Constants } from './framework/constants';
import { localConfig } from './localConfig';
import { configuration } from './framework/configuration';
import { clientEvent } from './framework/clientEvent';
const { ccclass, property } = _decorator;

/**
 * Predefined variables
 * Name = SelectLevelPopup
 * DateTime = Tue Aug 12 2025 23:17:08 GMT+0700 (Indochina Time)
 * Author = MoonMoon246
 * FileBasename = SelectLevelPopup.ts
 * FileBasenameNoExtension = SelectLevelPopup
 * URL = db://assets/scripts/SelectLevelPopup.ts
 * ManualUrl = https://docs.cocos.com/creator/3.4/manual/en/
 *
 */
 
@ccclass('SelectLevelPopup')
export class SelectLevelPopup extends BasePopup {
     @property(EditBox)
    txtSelectLevel: EditBox;

    @property(Button)
    btnOK: Button;

    public onEnable(): void {
        super.onEnable();
        this.btnOK.node.on(Constants.CLICK, this.touchSelectLevel, this);
    }

    public onDisable(): void {
        super.onDisable();
        this.btnOK.node.off(Constants.CLICK, this.touchSelectLevel, this);
    }
    start() {

    }

    update(deltaTime: number) {
        
    }

    touchSelectLevel() {
        try {
            let level = parseInt(this.txtSelectLevel.string);
            localConfig.instance.currLevelUnlock = level;
            configuration.instance.setData_LevelUnlock(localConfig.instance.currLevelUnlock);
            clientEvent.dispatchEvent(Constants.LEVEL_UNLOCK);
            this.hidePopup_Finished();
        } catch (error) {
            console.log(error);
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
