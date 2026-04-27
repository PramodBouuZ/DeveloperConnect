export default function handler(req,res){
  if(req.method==='GET'){
    res.status(200).json([{title:'Build React App', budget:5000}]);
  } else {
    res.status(200).json({message:'Project Created'});
  }
}
