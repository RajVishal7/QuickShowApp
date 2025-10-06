export const dateFormate = (date) => {


    return new Date(date).toLocaleString('en-US',{
        
        weekday: 'short',
        month: 'long', // ✅ correct
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
    })
}