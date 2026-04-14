import data from './users.json' with { type: 'json' };

const user =async  (req, res) => {
    try{
     let response = await res.json(data);
     console.log(response);
    }
    catch(err){
        console.log(err);
    }
 
}
export default user;