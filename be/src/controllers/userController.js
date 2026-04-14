import data from './users.json' with { type: 'json' };

const user = async (req, res) => {
    try {
       
        const { name, company, country, page = 1, limit = 10 } = req.query;

        let filteredData = data.filter(user => {
            let matches = true;

            if (name) {
                matches = matches && user.name.toLowerCase().includes(name.toLowerCase());
            }

            if (company) {
                matches = matches && user.company.toLowerCase().includes(company.toLowerCase());
            }

            if (country) {
                matches = matches && user.country.toLowerCase() === country.toLowerCase();
            }

            return matches;
        });

   
        const pageNum = parseInt(page);
        const limitNum = parseInt(limit);
        const totalRecords = filteredData.length;
        const totalPages = Math.ceil(totalRecords / limitNum);
        const startIndex = (pageNum - 1) * limitNum;
        const endIndex = startIndex + limitNum;

   
        const paginatedData = filteredData.slice(startIndex, endIndex);

       
        res.json({
            success: true,
            data: paginatedData,
            pagination: {
                currentPage: pageNum,
                pageSize: limitNum,
                totalRecords: totalRecords,
                totalPages: totalPages,
            }
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: 'Error fetching users',
            error: err.message
        });
    }
}

export default user;
