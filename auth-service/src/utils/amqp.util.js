import amqp from "amqplib";
import logger from "./logger.util.js";
import essenstialCreds from "../validators/creds.validate.js";

let amqpConnection = null
let channel = null

const EXCHANGE_NAME = "auth_events"

const connectRabbitMQ = async () => {
    try {
        amqpConnection = await amqp.connect(essenstialCreds.RABBITMQ_URL);
        channel = await amqpConnection.createChannel();

        await channel.assertExchange(EXCHANGE_NAME, "topic", { durable: true })

        logger.info("Connected to RabbitMQ Server!")

        return channel;
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const publishEvent = async (routingKey, payload) => {
    if (!channel) {
        await connectRabbitMQ();
    }

    logger.info(`Payload: ${payload}`)

    channel.publish(EXCHANGE_NAME, routingKey, Buffer.from(JSON.stringify(payload)))

    logger.info(`Event Published Successfully! ${routingKey}`)
} 

export default connectRabbitMQ;