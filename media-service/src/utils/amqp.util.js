import amqp from "amqplib";
import essentialCreds from "../validators/creds.validator.js";
import logger from "../../../post-service/src/utils/logger.util.js";

let channel = null;
let amqpConnection = null;

const EXCHANGE_NAME = "media_events"

const connectRabbitMQ = async () => {
    try {
        amqpConnection = await amqp.connect(essentialCreds.RABBITMQ_URL)
        channel = await amqpConnection.createChannel();

        await channel.assertExchange(EXCHANGE_NAME, "topic", { durable: true })
        logger.info("Connected to RabbitMQ Successfully!")

        return channel;
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong ${err}`)
    }
}

export const publishEvent = async (routingKey, message) => {
    if (!channel) {
        await connectRabbitMQ();
    }

    channel.publish(EXCHANGE_NAME, routingKey, Buffer.from(JSON.stringify(message)))
    logger.info(`Event Published Successfully: ${routingKey}`)
} 

export const consumeEvent = async (routingKey, callback) => {
    if (!channel) {
        await connectRabbitMQ();
    }

    const queue = await channel.assertQueue("", { exclusive: true })
    await channel.bindQueue(queue.queue, EXCHANGE_NAME, routingKey)

    channel.consume(queue.queue, (message) => {
        if (message) {
            const content = JSON.parse(message.content.toString())

            callback(content)
            channel.ack(message)
        }
    })

    logger.info(`Subscribed to Event: ${routingKey}`)
}

export default connectRabbitMQ;
