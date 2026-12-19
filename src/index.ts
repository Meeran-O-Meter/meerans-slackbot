import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    //Welcoming za userrrr
    app.event('member_joined_channel', async({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID){
            await say(`<@U0A3CUSSP4J>, there's a strange creature at our doorstep..The names <@${event.user}> apparently. How nice..`);
        };


    });

    await app.start(process.env.PORT || 3300);
    app.logger.info("Meeranpheus is online!")
})();
