const userModel = require("../models/user.model");
const cryppto = require("crypto");

const jwt = require("jsonwebtoken");




async function registerController (req, res) {
  const { username, email, password, bio, profileImage } = req.body;

  const isUserExistByEmail = await userModel.findOne({ email });

  // Check email is exist
  // if(isUserExistByEmail){
  //   return  res.status(409).json({
  //         message:"User already exists with same email"
  //     })
  // }

  // Check username  is exist
  //  const isUserExistByUsername = await userModel.findOne({username})

  //     if(isUserExistByUsername){
  //   return  res.status(409).json({
  //         message:"User already exists with same username "
  //     })
  // }

  const isUserAlreadyExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExist) {
    return res.status(409).json({
      message:
        "User Already exists" +
        (isUserAlreadyExist.email == email
          ? "Email Already exists"
          : "Username is Already exists"),
    });
  }

  const hash = cryppto.createHash("sha256").update(password).digest("hex");

  const user = await userModel.create({
    username,
    email,
    bio,
    profileImage,
    password: hash,
  });

  /*
Two condition that we need to follow 

1. User ka deta hona chahiye 
2. Data Unique hona chahiye 

*/
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("token", token);

  res.status(201).json({
    message: "User created Successfully",
    user: {
      email: user.email,
      username: user.username,
      bio: user.bio,
      profileImage: user.profileImage,
    },
  });
}





async function loginController(req, res)  {

  const user = await userModel.findOne({
$or:[
  // condition 1
  { 
        username:username
   },
  // condition 2 
  { 
    
      email:email
  }
]


  })

  if(!user){
    return res.status(404).json({
      message:"User not found"
    })
  }

    const hash = cryppto.createHash("sha256").update(password).digest("hex");

    const isPasswordValid = hash == user.password

    if(!isPasswordValid) { 
      return res.status(401).json({
       
        message:"Password invalid "

      })
    }

    const token = jwt.sign({
      user:user_id
    },
   process.env.JWT_SECRET,
   {expiresIn:"1d"}
  )

  res.cookie("token",token)

  res.status(200).json({
    message:"User loggedIn successfully",
    user:{
      username:user.username,
      email:user.email,
      bio:user.bio,
      profileImage:user.profileI

    }
  })


}


module.exports = {
    registerController,
    loginController
}