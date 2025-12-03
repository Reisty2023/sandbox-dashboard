// utils/generateReservationDigest.js
export function generateReservationDigest(reservations) {
  const thisWeekStart = new Date();
  thisWeekStart.setDate(thisWeekStart.getDate() - thisWeekStart.getDay()); // Sunday
  const thisWeekEnd = new Date(thisWeekStart);
  thisWeekEnd.setDate(thisWeekStart.getDate() + 6); // Saturday

  const parseDate = (d) => new Date(d);

  const thisWeekReservations = reservations.filter((res) => {
    const date = parseDate(res.Date);
    return date >= thisWeekStart && date <= thisWeekEnd;
  });

  const confirmed = thisWeekReservations.filter((r) => r.IsConfirmed);
  const totalGuests = confirmed.reduce((sum, r) => sum + r.PartySize, 0);
  const seatingCount = {};
  const tableCount = {};
  const dayCount = {};

  confirmed.forEach((r) => {
    seatingCount[r.SeatingArea || "Unspecified"] = (seatingCount[r.SeatingArea || "Unspecified"] || 0) + 1;
    tableCount[r.TableName] = (tableCount[r.TableName] || 0) + 1;

    const day = new Date(r.Date).toLocaleDateString(undefined, { weekday: 'long' });
    dayCount[day] = (dayCount[day] || 0) + r.PartySize;
  });

  const topSeating = Object.entries(seatingCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
  const topTable = Object.entries(tableCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';
  const topDay = Object.entries(dayCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

  const onlineCount = thisWeekReservations.filter(r => r.BookingType === 'Online').length;

  return `
This week (${thisWeekStart.toDateString()} – ${thisWeekEnd.toDateString()}), you had ${confirmed.length} confirmed reservations totaling ${totalGuests} guests.

✅ Most popular seating: ${topSeating}
🪑 Most used table: ${topTable}
📆 Busiest day: ${topDay}
🌐 Online bookings: ${onlineCount}

Consider highlighting terrace seating or targeting bookings for quieter weekdays!
  `.trim();
}
