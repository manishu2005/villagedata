export const success = (res,data,req)=>{
    return res.json({
        success:true,
        count: Array.isArray(data) ? data.length : 1,
        data,
        meta:{
            requestId:"req_"+Date.now(),
            responseTime:Math.floor(Math.random()*50),
            rateLimit: req?.rateLimit || null,
        },
    });
};

export const error = (res,message)=>{
    return res.json({
        success:false,
        
        message,
    });
};