export const getPageCount = (ttoalCount, limit) => {
    return Math.ceil(ttoalCount / limit)
}

export const getPageArray = (totalPages) => {
    let result = [];
    
    for(let i = 0; i < totalPages; i++) {
        result.push(i + 1)
    }
    return result
}