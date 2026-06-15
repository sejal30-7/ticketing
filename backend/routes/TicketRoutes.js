const express = require('express');
const router = express.Router();

const Ticket = require('../model/ticket');


router.get('/', async (req, res) => {
   
        const tickets = await Ticket.find();
        res.json(tickets);

});


router.post('/', async (req, res) => {
    try {
        const newTicket = new Ticket({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            createdBy: req.body.createdBy
        });

        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to create ticket" });
    }
});


router.patch('/:id', async (req, res) => {
    try {
        const updatedTicket = await Ticket.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new: true }
        );
        res.json(updatedTicket);
    } catch (error) {
        res.status(500).json({ message: "Failed to update ticket" });
    }
});

router.delete('/:id', async (req, res) => {
    try{
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ message: "Ticket deleted successfully" });
    }catch(error){
        res.status(400).json({ error:error.message });
    }
});

module.exports = router;