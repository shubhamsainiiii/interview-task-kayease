const contact = require('../Model/Contact')

exports.create = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body
        const newContact = new contact({ name, email, phone, password });
        await newContact.save();
        res.status(202).send({ message: "form submitted", contact: newContact });
    }
    catch (error) {
        res.status(500).send({ message: "seomething went wrong", error });
    };
}