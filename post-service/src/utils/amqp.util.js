import amqp from "amqplib";
import logger from "./logger.util.js";
import essentialCreds from "../validators/creds.validator.js";

let amqpConnection = null
let channel = null

const EXCHANGE_NAME = "post_events"

const connectRabbitMQ =  async () => {
    try {
        amqpConnection = await amqp.connect(essentialCreds.RABBITMQ_URL)
        channel = await amqpConnection.createChannel();

        await channel.assertExchange(EXCHANGE_NAME, "topic", { durable: true })
        logger.info("Connected to RabbitMQ Server")

        return channel
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const publishEvent = async (routingKey, message) => {
    if (!channel) {
        await connectRabbitMQ();
    }

    channel.publish(EXCHANGE_NAME, routingKey, Buffer.from(JSON.stringify(message)))
    logger.info(`Event Published Successfully: ${routingKey}`)
}

export default connectRabbitMQ;