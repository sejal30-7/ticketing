import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './TicketList.css';

function TicketList() {
    const [tickets, setTickets] = useState([]);
    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/tickets');
            setTickets(response.data);
        } catch (error) {
            alert('Error fetching tickets:', error);
        }
};

    useEffect(() => {
        fetchItems();
        window.addEventListener('ticketCreated', fetchItems);
        return () => {
            window.removeEventListener('ticketCreated', fetchItems);
        };
    }, []);

    
    const updateTickets = async(id , newStatus) => {
        try {
            await axios.patch(`http://localhost:5000/api/tickets/${id}`, { status: newStatus });
            setTickets((prevTickets) =>
                prevTickets.map((ticket) =>
                    ticket._id === id ? { ...ticket, status: newStatus } : ticket
                )
            );
        } catch (error) {
            alert('Error updating ticket:', error);
        }
    };


const deleteTicket = async (id) => {
    try{
        await axios.delete(`http://localhost:5000/api/tickets/${id}`);
        setTickets(prevTickets=>prevTickets.filter(ticket=>ticket._id !== id));
    }catch(error){
        alert('Error deleting ticket:');
    }
};

return (
    <div>
        {tickets.map((ticket) => (
            <div key={ticket._id} className='ticket-card'>
                <h3>{ticket.title}</h3>
                <p>status: {ticket.status}</p>
                
       <div className='ticket-buttons'>
        <button onClick={() => updateTickets(ticket._id, 'In progress')}>In Progress</button>
        <button onClick={() => updateTickets(ticket._id, 'resolved')}>Resolved</button>

        <button className="delete-btn" onClick={() => deleteTicket(ticket._id)}>
            DELETE
        </button>
    </div>
            </div>
        ))}
    </div>

);
}
export default TicketList;