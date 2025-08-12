type MessageType = {
    message: any;
    bot_message_payload_elements: any[];
    schedule_interval?: number;
    payload?: any;
};

const DAILY_MESSAGE = {
    gameid: "catsort",
    dataDaily: [
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Time to play with your cat! 😺",
            sub_text: "😻 Sorting lovely kittens and enjoying the fun!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Hungry cat! 😾😾😾",
            sub_text: "⏰ Don't forget to feed your cat!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Playful cat! 😸😸😸",
            sub_text: "🐈 They want to chase a laser pointer! 🐈",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Cuddly cat! 😻😻😻",
            sub_text: "They want to nap on your lap!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Cuddly cat! 😻😻😻",
            sub_text: "They want to nap on your lap!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Mischievous cat! 😸😸😸",
            sub_text: "They knocked over a vase!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Adventurous cat! 😽😽😽",
            sub_text: "They're exploring the backyard!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
		,
        {
            imageUrl: "https://imgur.com/rm8kEXN.jpg",
            text: "Happy cat! 😻😻😻",
            sub_text: "They're purring and rubbing against your leg!",
            buttons: [
                {
                    type: "game_play",
                    title: "Play Now",
                    webview_height_ratio: "tall",
                    payload: {
                        type: "a2u",
                    },
                    url:""
                }
            ],
        }
    ],
};

export class A2uData {
    static a2uNotification(delayTime: number) {
        let _elements = [];
        let page = DAILY_MESSAGE.dataDaily;
        let length = page.length;
        let _index = Math.floor(Math.random() * length);
        let _data = page[_index];
        let buttonDatas = _data.buttons;
        let buttons = [];
        for (let buttonData of buttonDatas) {
            switch (buttonData.type) {
                case "web_url":
                    let _buttonWeb = {
                        type: buttonData.type,
                        title: buttonData.title,
                        url: buttonData.url,
                    };
                    buttons.push(_buttonWeb);
                    break;
                case "game_play":
                    if (buttonData.payload) {
                        var payload = JSON.parse(
                            JSON.stringify(buttonData.payload)
                        );
                        payload.time = Date.now() + delayTime * 1000;
                        payload.index = _index;
                    }
                    let _buttonPlay = {
                        type: buttonData.type,
                        title: buttonData.title,
                        payload: payload ? JSON.stringify(payload) : "{}",
                    };
                    buttons.push(_buttonPlay);
                    break;
                default:
                    break;
            }
        }

        _elements.push({
            title: _data.text,
            subtitle: _data.sub_text,
            image_url: _data.imageUrl,
            buttons: buttons,
        });

        let element = _elements[0];
        if (delayTime > 0) {
            var messageData: MessageType = {
                message: {
                    title: element.title,
                    body: element.subtitle,
                    media_url: element.image_url,
                },
                payload: buttons[0].payload,
                schedule_interval: delayTime,
                bot_message_payload_elements: _elements,
            };
        } else {
            messageData = {
                message: {
                    title: element.title,
                    body: element.subtitle,
                    media_url: element.image_url,
                },
                payload: buttons[0].payload,
                bot_message_payload_elements: _elements,
            };
        }

        return messageData;
    }
}
