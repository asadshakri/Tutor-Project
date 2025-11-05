const express=require('express');
const router=express.Router();

const sessionContainer=require('../controller/sessionController');

router.post('/createSession',sessionContainer.createSession);
router.get("/join/:unique_id",sessionContainer.studentSession);

module.exports=router;



