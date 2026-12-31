export default function handler(req,res){
 const donated=355, distributed=328
 const wasted=donated-distributed
 res.setHeader('Cache-Control','public, s-maxage=3600')
 res.status(200).json({donated,distributed,wasted,wasteShare:+(100*wasted/donated).toFixed(1)})
}