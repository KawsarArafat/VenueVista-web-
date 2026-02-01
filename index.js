const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const { empty } = require('statuses');
const { type } = require('os');
const e = require('express');
const { time } = require('console');
const status = require('statuses');
const app = express();
const port = 5000;

// Enable CORS for all origins (or specify a particular origin if needed)
app.use(cors());

// Middleware to parse JSON bodies
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static folder to serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Serve static files from root directory
app.use(express.static(__dirname));

// Route for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'LandingPage.html'));
});

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/VenueVistaDB')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });

// Define user schema
const userSchema = new mongoose.Schema({
  name: String,
  mobileNo: String,
  passwords: String
}, { collection: 'users' });


// Define venue schema
const venueSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  location: { type: String, required: true },
  discount: { type: Number, required: true }
}, { collection: 'venues' });

const footballSchema = new mongoose.Schema({
  name: { type: String, required: true },
  length: { type: Number, required: true },
  width: { type: Number, required: true },
  capacity: { type: Number, required: true },
  image: { type: String, required: true }
}, { collection: 'football' });

const badmintonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  length: { type: Number, required: true },
  width: { type: Number, required: true },
  capacity: { type: Number, required: true },
  image: { type: String, required: true }
}, { collection: 'badminton' });

const swimmingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  length: { type: Number, required: true },
  width: { type: Number, required: true },
  capacity: { type: Number, required: true },
  image: { type: String, required: true }
}, { collection: 'swimming' });

const shopSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sports_shop: { type: Boolean, required: true },
  food_court: { type: Boolean, required: true },
  snacks_counter: { type: Boolean, required: true }
}, { collection: 'shop' });

// Create models
const User = mongoose.model('User', userSchema);
const Venue = mongoose.model('Venue', venueSchema);
const Football = mongoose.model('Football', footballSchema);
const Badminton = mongoose.model('Badminton', badmintonSchema);
const Swimming = mongoose.model('Swimming', swimmingSchema);
const Shop = mongoose.model('Shop', shopSchema);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// POST /register route
app.post('/register', async (req, res) => {
  const { fullName, mobile, password } = req.body;

  try {
    const newUser = new User({ name: fullName, mobileNo: mobile, passwords: password });
    await newUser.save();
    //console.log('User saved:', newUser);

    res.json({ success: true, message: 'User registered successfully!' });
  } catch (error) {
    console.error('Database save error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// POST /add-venue route
app.post('/add-venue', upload.fields([
  { name: 'football_image', maxCount: 1 },
  { name: 'badminton_image', maxCount: 1 },
  { name: 'swimming_image', maxCount: 1 }
]), async (req, res) => {
  const { name, location, football_length, football_width, football_capacity, badminton_length, badminton_width, badminton_capacity, swimming_length, swimming_width, swimming_capacity, sports_shop, food_court, snacks_counter } = req.body;

  try {
    console.log('Received data:', req.body);
    console.log('Received files:', req.files);

    const newVenue = new Venue({
      name,
      location,
      discount: 0
      
    });

    const newFootball = new Football({
      name,
      length: football_length,
      width: football_width,
      capacity: football_capacity,
      image: req.files['football_image'] ? req.files['football_image'][0].path : ''
    });

    const newBadminton = new Badminton({
      name,
      length: badminton_length,
      width: badminton_width,
      capacity: badminton_capacity,
      image: req.files['badminton_image'] ? req.files['badminton_image'][0].path : ''
    });

    const newSwimming = new Swimming({
      name,
      length: swimming_length,
      width: swimming_width,
      capacity: swimming_capacity,
      image: req.files['swimming_image'] ? req.files['swimming_image'][0].path : ''
    });

    const newShop = new Shop({
      name,
      sports_shop: sports_shop === 'true',
      food_court: food_court === 'true',
      snacks_counter: snacks_counter === 'true'
    });

    await newVenue.save();
    await newFootball.save();
    await newBadminton.save();
    await newSwimming.save();
    await newShop.save();
    //console.log('Venue saved:', newVenue);

    res.json({ success: true, message: 'Venue added successfully!' });
  } catch (error) {
    console.error('Database save error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// POST /login route
app.post('/login', async (req, res) => {
  const { mobile, password } = req.body;

  try {
    const user = await User.findOne({ mobileNo: mobile });

    if (!user) {
      return res.status(400).json({ success: false, message: 'User not found' });
    }

    if (user.passwords !== password) {
      return res.status(400).json({ success: false, message: 'Incorrect password' });
    }

    // Login successful
    //console.log("Login successful for user:", mobile);
    res.json({ success: true, message: "Login successful", username: user.name });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

//user dashboard
app.get('/user_dashboard', async (req, res) => {
  try {
    // Fetch all venue names and locations
    const venues = await Venue.find(); // Fetch name and location from venues

    // Fetch all football images
    const footballImages = await Football.find({}, 'name image'); // Fetch football images

    // Fetch all badminton images
    const badmintonImages = await Badminton.find({}, 'name image'); // Fetch badminton images

    // Fetch all swimming images
    const swimmingImages = await Swimming.find({}, 'name image'); // Fetch swimming images

    // Combine the data into a single response
    const combinedData = venues.map((venue) => ({
      name: venue.name,
      location: venue.location,
      discount: venue.discount,
      football_image: footballImages.find(f => f.name === venue.name)?.image || null,
      badminton_image: badmintonImages.find(b => b.name === venue.name)?.image || null,
      swimming_image: swimmingImages.find(s => s.name === venue.name)?.image || null
    }));

    //console.log('Combined data:', combinedData);

    res.json({ success: true, data: combinedData });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

//admin dashboard
app.get('/admin_dashboard', async (req, res) => {
  try {
    // Fetch all venue names and locations
    const venues = await Venue.find({}, 'name location'); // Fetch name and location from venues

    // Fetch all football images
    const footballImages = await Football.find({}, 'name image'); // Fetch football images

    // Fetch all badminton images
    const badmintonImages = await Badminton.find({}, 'name image'); // Fetch badminton images

    // Fetch all swimming images
    const swimmingImages = await Swimming.find({}, 'name image'); // Fetch swimming images

    // Combine the data into a single response
    const combinedData = venues.map((venue) => ({
      name: venue.name,
      location: venue.location,
      football_image: footballImages.find(f => f.name === venue.name)?.image || null,
      badminton_image: badmintonImages.find(b => b.name === venue.name)?.image || null,
      swimming_image: swimmingImages.find(s => s.name === venue.name)?.image || null
    }));

    //console.log('Combined data:', combinedData);

    res.json({ success: true, data: combinedData });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Add this route to fetch venue data for search grounds
app.get('/user_searchground', async (req, res) => {
  try {
    // Fetch all venues from the database
    const venues = await Venue.find({}, 'name location discount'); // Fetch name and location from venues

    // Fetch all football images
    const footballImages = await Football.find({}, 'name image'); // Fetch football images

    // Combine the data into a single response
    const combinedData = venues.map((venue) => ({
      name: venue.name,
      location: venue.location,
      discount: venue.discount,
      football_image: footballImages.find(f => f.name === venue.name)?.image || null
    }));

    // console.log('Combined data:', combinedData);

    res.json({ success: true, venues: combinedData });
  } catch (error) {
    console.error('Error fetching venues:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// // Add this route to fetch venue data for search grounds
// app.get('/user_searchground', async (req, res) => {
//   try {
//     // Fetch all venues from the database
//     const venues = await Venue.find({}, 'name location discount '); // Fetch name, location, and image
    
//     res.json({ success: true, venues });
//   } catch (error) {
//     console.error('Error fetching venues:', error);
//     res.status(500).json({ success: false, message: 'Internal server error' });
//   }
// });

// app.get('/user_searchground', async (req, res) => {
//   try {
//     // Fetch all venues from the database
//     const venues = await Venue.find({}, 'name location football_image'); // Fetch name, location, and image
//     console.log(venues);
//     res.json({ success: true, venues });
//   } catch (error) {
//     console.error('Error fetching venues:', error);
//     res.status(500).json({ success: false, message: 'Internal server error' });
//   }
// });

// Fetch the venue details and calculate the discounted cost
app.get('/ground_details', async (req, res) => {
  try {
    const { name } = req.query;

    // Fetch the venue details
    const venue = await Venue.findOne({ name });

    if (!venue) {
      return res.status(404).json({ success: false, message: 'Venue not found' });
    }

    // Fetch the football details
    const football = await Football.findOne({ name: venue.name }, 'image length width capacity');

    // Fetch the badminton details
    const badminton = await Badminton.findOne({ name: venue.name }, 'image length width capacity');

    // Fetch the swimming details
    const swimming = await Swimming.findOne({ name: venue.name }, 'image length width capacity');

    // Fetch the shop details
    const shop = await Shop.findOne({ name: venue.name });

    res.json({
      success: true,
      name: venue.name,
      location: venue.location,
      discount: venue.discount,
      football_image: football?.image || null,
      football_length: football?.length || null,
      football_width: football?.width || null,
      football_capacity: football?.capacity || null,
      badminton_image: badminton?.image || null,
      badminton_length: badminton?.length || null,
      badminton_width: badminton?.width || null,
      badminton_capacity: badminton?.capacity || null,
      swimming_image: swimming?.image || null,
      swimming_length: swimming?.length || null,
      swimming_width: swimming?.width || null,
      swimming_capacity: swimming?.capacity || null,
      sports_shop: shop?.sports_shop || null,
      food_court: shop?.food_court || null,
      snacks_counter: shop?.snacks_counter || null
    });
  } catch (error) {
    console.error('Error fetching ground details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Define booking schema
const bookingSchema = new mongoose.Schema({
  venue: { type: String, required: true },
  date: { type: String, required: true },
  slot1: { type: String },  // Corrected: type is String
  slot2: { type: String },
  slot3: { type: String },
  slot4: { type: String },
  slot5: { type: String },
  slot6: { type: String },
  slot7: { type: String },
  slot8: { type: String },
  slot9: { type: String },
  football: { type: Boolean, required: true },
  badminton: { type: Boolean, required: true },
  swimming: { type: Boolean, required: true },
  amount: { type: Number, required: true },
}, { collection: 'bookings' });


const userBookingSchema = new mongoose.Schema({
  username: { type: String, required: true },
  venue: { type: String, required: true },
  date: { type: String, required: true },
  slot: { type: String, required: true },
  football: { type: Boolean, required: true },
  badminton: { type: Boolean, required: true },
  swimming: { type: Boolean, required: true },
  amount: { type: Number, required: true },
  
}, { collection: 'user_bookings' });

const userBooking = mongoose.model('UserBooking', userBookingSchema);

// Create booking model
const Booking = mongoose.model('Booking', bookingSchema);

// POST /booking route
// POST /booking route
app.post('/booking', async (req, res) => {
  const { name, venue, date, slot, football, badminton, swimming, amount } = req.body;

  if (!name || !venue || !date || !slot) {
    console.error("Missing required fields:", { name, venue, date, slot });
    return res.status(400).json({ success: false, message: "Missing required fields!" });
  }

  try {
    // Search for an existing booking using the venue and date
    let booking = await Booking.findOne({ venue, date });
    // console.log('Booking:', booking);


    

      // Update the slot if the booking is found
    if (booking) {
      // Update the slot if the booking is found
      if (booking[slot] !== undefined) {
        booking[slot] = name;
        booking.amount += amount;
      } else {
          // console.log('Invalid slot:', slot);
          return res.status(400).json({ success: false, message: "Invalid slot!" });
        }
    } else {
      // Create a new booking if no booking is found
      const slotFields = {
        slot1: '',
        slot2: '',
        slot3: '',
        slot4: '',
        slot5: '',
        slot6: '',
        slot7: '',
        slot8: '',
        slot9: ''
      };

      if (slotFields.hasOwnProperty(slot)) {
        slotFields[slot] = name;
      }

      booking = new Booking({
        venue,
        date,
        ...slotFields,
        football,
        badminton,
        swimming,
        amount
      });
    }

    await booking.save();

    // Create a user booking
    const newUserBooking = new userBooking({
      username: name,
      venue,
      date,
      slot,
      football,
      badminton,
      swimming,
      amount
    });

    await newUserBooking.save();
    // console.log('User Booking:', newUserBooking);


    res.status(201).json({ success: true, message: "Booking created/updated successfully!" });
  } catch (error) {
    console.error('Error creating/updating booking:', error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// GET /bookings route to fetch bookings for a specific venue
app.get('/slotCheck', async (req, res) => {
  const { venue } = req.query;

  if (!venue) {
    return res.status(400).json({ success: false, message: "Missing required field: venue" });
  }

  try {
    const bookings = await Booking.find({ venue });
    res.json({ success: true, bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// GET the slots for a specific venue while searching for a booking
app.get('/searching/slotCheck', async (req, res) => {
  const { venue, date } = req.query;

  if (!venue || !date) {
    return res.status(400).json({ success: false, message: "Missing required fields: venue and date" });
  }

  try {
    const bookings = await Booking.findOne({ venue, date });
    res.json({ success: true, bookings: bookings ? bookings : {} });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// GET /schedule route to fetch bookings for a specific user
app.get('/schedule', async (req, res) => {
  const { username } = req.query;

  if (!username) {
    return res.status(400).json({ success: false, message: "Missing required field: username" });
  }

  try {
    const bookings = await Booking.find({
      $or: [
        { slot1: username },
        { slot2: username },
        { slot3: username },
        { slot4: username },
        { slot5: username },
        { slot6: username },
        { slot7: username },
        { slot8: username },
        { slot9: username }
      ]
    });
    //console.log('Bookings:', bookings);
    res.json({ success: true, bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Define cancellation schema
const cancellationSchema = new mongoose.Schema({
  username: { type: String, required: true },
  venue: { type: String, required: true },
  date: { type: String, required: true },
  slot: { type: String, required: true },
  reason: { type: String, required: true },
  status: { type: String, default: 'Pending' }
}, { collection: 'cancellations' });

const Cancellation = mongoose.model('Cancellation', cancellationSchema);

// POST /cancel-booking route to handle booking cancellation
app.post('/cancel-booking', async (req, res) => {
  const { username, venue, date, slot, reason } = req.body;

  if (!username || !venue || !date || !slot || !reason) {
    console.error("Missing required fields:", { username, venue, date, slot, reason });
    return res.status(400).json({ success: false, message: "Missing required fields!" });
  }

  try {
    const newCancellation = new Cancellation({
      username,
      venue,
      date,
      slot,
      reason
    });

    await newCancellation.save();
    res.status(201).json({ success: true, message: "Cancellation saved successfully!" });
  } catch (error) {
    console.error('Error saving cancellation:', error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// Add this route to fetch total amount for venues during a date range
app.get('/admin_collection', async (req, res) => {
  const { startDate, endDate } = req.query;

  if (!startDate || !endDate) {
    return res.status(400).json({ success: false, message: "Missing required fields: startDate and endDate" });
  }

  try {
    const bookings = await Booking.find({
      date: {
        $gte: startDate,
        $lte: endDate
      }
    });

    const venueAmounts = bookings.reduce((acc, booking) => {
      if (!acc[booking.venue]) {
        acc[booking.venue] = { amount: 0, image: '' };
      }
      acc[booking.venue].amount += booking.amount;
      return acc;
    }, {});

    // Fetch all venues
    const venues = await Venue.find({}, 'name location');
    const footballImages = await Football.find({}, 'name image');

    // Add venues without bookings to the venueAmounts object
    venues.forEach(venue => {
      if (!venueAmounts[venue.name]) {
        venueAmounts[venue.name] = { amount: 0, image: '' };
      }
      const footballImage = footballImages.find(f => f.name === venue.name);
      if (footballImage) {
        venueAmounts[venue.name].image = footballImage.image;
      }
    });

    res.json({ success: true, venueAmounts });
  } catch (error) {
    console.error('Error fetching total amount:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


const eventSchema = new mongoose.Schema({
  event_name: { type: String, required: true },
  event_date: { type: String, required: true },
  event_time: { type: String, required: true },
  event_location: { type: String, required: true },
  no_of_participants: { type: Number, required: true },
  event_image: { type: String, required: true },
  no_of_teams: { type: Number, required: true },
  entry_fee: { type: Number, required: true }
}, { collection: 'events' });

const Event = mongoose.model('Event', eventSchema);

// POST /add-event route
app.post('/add-event', upload.single('event_image'), async (req, res) => {
  const { event_name, event_date, event_time, event_location, no_of_participants, no_of_teams, entry_fee } = req.body;

  try {
    const newEvent = new Event({
      event_name,
      event_date,
      event_time,
      event_location,
      no_of_participants,
      no_of_teams,
      entry_fee,
      event_image: req.file ? req.file.path : ''
    });

    await newEvent.save();
    //console.log('Event saved:', newEvent);

    res.json({ success: true, message: 'Event added successfully!' });
  } catch (error) {
    console.error('Database save error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


// GET /events route to fetch all events
app.get('/events', async (req, res) => {
  try {
    const events = await Event.find({});
    // console.log('Events:', events);
    res.json({ success: true, events });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// GET /event_details route to fetch event details by event_name
app.get('/event_details', async (req, res) => {
  try {
    const { event_name } = req.query;

    // Fetch the event details
    const event = await Event.findOne({ event_name });

    if (!event) {
      return res.status(404).json({ success: false, message: 'Event not found' });
    }
    // console.log('Event:', event);

    res.json({ success: true, event });
  } catch (error) {
    console.error('Error fetching event details:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});


const eventBookingSchema = new mongoose.Schema({
  username: { type: String, required: true },
  event_name: { type: String, required: true },
  event_date: { type: String, required: true },
  event_time: { type: String, required: true },
  entry_fee: { type: Number, required: true },
  phone_number: { type: String, required: true }
}, { collection: 'event_bookings' });

const EventBooking = mongoose.model('EventBooking', eventBookingSchema);

// POST /event_booking route to handle event booking
app.post('/event_booking', async (req, res) => {
  const { username, event_name, event_date, event_time, entry_fee, phone_number } = req.body;

  if (!username || !event_name || !event_date || !event_time || !entry_fee || !phone_number) {
    return res.status(400).json({ success: false, message: "Missing required fields!" });
  }

  try {
    const newEventBooking = new EventBooking({
      username,
      event_name,
      event_date,
      event_time,
      entry_fee,
      phone_number
    });

    await newEventBooking.save();
    res.status(201).json({ success: true, message: "Event booking created successfully!" });
  } catch (error) {
    console.error('Error creating event booking:', error.message);
    res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
});


// GET /cancellations route to fetch cancellation data
app.get('/cancellations', async (req, res) => {
  try {
    const cancellations = await Cancellation.find({});
    res.status(200).json({ success: true, cancellations });
  } catch (error) {
    console.error('Error fetching cancellations:', error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});

// DELETE /delete-booking route to handle deletion of booking, user booking, and cancellation
app.delete('/delete-booking', async (req, res) => {
  const { username, venue, date, slot } = req.body;

  if (!username || !venue || !date || !slot) {
    console.error("Missing required fields:", { username, venue, date, slot });
    return res.status(400).json({ success: false, message: "Missing required fields!" });
  }

  try {
    // Delete from cancellations
    await Cancellation.deleteOne({ username, venue, date, slot });

    // Delete from user bookings
    await userBooking.deleteOne({ username, venue, date, slot });

    // Update the booking slot to null
    const booking = await Booking.findOne({ venue, date });
    if (booking) {
      booking[slot] = '';
      await booking.save();
    }

    res.status(200).json({ success: true, message: "Booking deleted successfully!" });
  } catch (error) {
    console.error('Error deleting booking:', error);
    res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
});


// DELETE /delete-cancellation route to handle deletion of a cancellation entry
app.delete('/delete-cancellation/cancelbtn', async (req, res) => {
  const { username, venue, date, slot } = req.body;

  if (!username || !venue || !date || !slot) {
    console.error("Missing required fields:", { username, venue, date, slot });
    return res.status(400).json({ success: false, message: "Missing required fields!" });
  }

  try {
    // Delete from cancellations
    await Cancellation.deleteOne({ username, venue, date, slot });

    res.status(200).json({ success: true, message: "Cancellation deleted successfully!" });
  } catch (error) {
    console.error('Error deleting cancellation:', error);
    res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
});


// Update the discount for a specific venue
app.post('/update-discount', async (req, res) => {
  const { venue, discount } = req.body;

  if (!venue || discount === undefined) {
    return res.status(400).json({ success: false, message: "Missing required fields: venue and discount" });
  }

  try {
    const venueDoc = await Venue.findOne({ name: venue });
    if (!venueDoc) {
      return res.status(404).json({ success: false, message: "Venue not found for the specified name" });
    }

    venueDoc.discount = discount;
    await venueDoc.save();

    res.status(200).json({ success: true, message: "Discount updated successfully!" });
  } catch (error) {
    console.error('Error updating discount:', error);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
});
// Endpoint to fetch event booking data
app.get('/event_booking', async (req, res) => {
  const { event_name } = req.query;

  if (!event_name) {
    return res.status(400).json({ success: false, message: "Missing required field: event_name" });
  }

  try {
    const bookingData = await EventBooking.find({ event_name }, 'username phone_number');
    //console.log('Booking data:', bookingData);
    if (bookingData.length > 0) {
      res.json({ success: true, bookings: bookingData });
    } else {
      res.status(404).json({ success: false, message: 'Event booking not found' });
    }
  } catch (error) {
    console.error('Error fetching event booking data:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});







// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});