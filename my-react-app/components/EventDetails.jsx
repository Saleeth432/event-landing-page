function EventDetails({ event }) {
  return (
    <div className="event-details">
      <h2>{event.title}</h2>
      <p>{event.date}</p>
      <p>{event.location}</p>
      <p>{event.description}</p>
    </div>
  );
}
export default EventDetails;