// Custom JavaScript file for displaying opening hours indicator in footer
// Author: Matthew Bodden

const openingHoursList = document.getElementById('openingHours');
const openStatus = document.getElementById('openStatus');

if (openingHoursList && openStatus) {
    const openingHours = [
        {
            open: '07:30',
            close: '21:00'
        }, // Sunday - index 0
        {
            open: '06:00',
            close: '23:00'
        }, // Monday - index 1
        {
            open: '06:00',
            close: '23:00'
        }, // Tuesday - index 2
        {
            open: '06:00',
            close: '23:00'
        }, // Wednesday - index 3
        {
            open: '06:00',
            close: '23:00'
        }, // Thursday - index 4
        {
            open: '06:00',
            close: '23:00'
        }, // Friday - index 5
        {
            open: '07:30',
            close: '21:00'
        } // Saturday - index 6
    ];
    const bankHolidayHours = {
        open: '08:00',
        close: '18:00'
    };
    const CLOSING_TIME_SOON_MINUTES = 60;
    
    const getStatus = () => {
        // today's date
        const now = new Date();
        // get the day index (0 = Sunday, 1 = Monday, etc.)
        const todayIndex = now.getDay();
        // get today's opening hours
        let todayHours = openingHours[todayIndex];
        // need to identify if today is a bank holiday somehow
        const isBankHoliday = false;
        if (isBankHoliday) {
            todayHours = bankHolidayHours;
        }
        // extract opening and closing times for today
        const todayOpenTime = todayHours.open;
        const todayCloseTime = todayHours.close;
        // convert opening and closing times to minutes since midnight so calculation is easier
        const [openHour, openMinute] = todayOpenTime.split(':').map(Number);
        const [closeHour, closeMinute] = todayCloseTime.split(':').map(Number);
        const openTimeMinutes = openHour * 60 + openMinute;
        const closeTimeMinutes = closeHour * 60 + closeMinute;
        // get the current time in minutes since midnight
        const currentTimeMinutes = now.getHours() * 60 + now.getMinutes();
        
        // is it before opening time
        if (currentTimeMinutes < openTimeMinutes) {
            return "Closed, open's today at " + todayOpenTime;
        // is it during opening hours
        } else if (currentTimeMinutes >= openTimeMinutes && currentTimeMinutes < closeTimeMinutes) {
            // check if closing soon
            if (closeTimeMinutes - currentTimeMinutes <= CLOSING_TIME_SOON_MINUTES) {
                return 'Closing soon, open until ' + todayCloseTime;
            }
            // if not closing soon, still open
            return 'Open now, closes at ' + todayCloseTime;
        } else {
            // is it after closing time
            return "Closed, open's tomorrow at " + openingHours[(todayIndex + 1) % 7].open;
        }
    }

    // set the data-state attribute based on the current status
    const status = getStatus();
    if (status.startsWith('Open now')) {
        openStatus.setAttribute('data-state', 'open');
    } else if (status.startsWith('Closing soon')) {
        openStatus.setAttribute('data-state', 'closing-soon');
    } else {
        openStatus.setAttribute('data-state', 'closed');
    }
    openStatus.textContent = status;
}