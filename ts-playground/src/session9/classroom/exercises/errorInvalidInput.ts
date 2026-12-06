//Add input validation to slaHours and formatRequestId from previous sessions: 
// throw clear errors for invalid input

//id format
function formatRequestId(id: number, prefix = 'REQ'): string | number {
    if (id <= 0) { throw new Error(`Id could not be less than or equal to 0`); }
    if (prefix.trim() === '') {
        throw new Error('Prefix cannot be empty.');
    }
    const paddedNumber = id.toString().padStart(4, '0');
    return `${prefix}-${paddedNumber} `;
}

//sla calc
function slaHours(priority: number): number {
    if (priority < 1 || priority > 5) throw new Error(`Bad priority: ${priority}`);
    return priority === 1 ? 4 : priority <= 3 ? 24 : 72;
}