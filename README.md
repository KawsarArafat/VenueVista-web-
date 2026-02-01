# VenueVista 🏟️

A comprehensive venue booking and event management system that allows users to search, book venues, and manage events with real-time weather forecasting integration.

## 📋 Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### User Features

- 🔍 **Venue Search**: Search and browse available venues/grounds
- 📅 **Booking System**: Book venues with date and time selection
- 🎉 **Event Management**: View and register for upcoming events
- 🌤️ **Weather Forecast**: Check weather conditions for your booking date
- 💳 **Payment Integration**: Secure payment processing
- 👤 **User Profile**: Manage personal information and booking history
- 📊 **Booking Schedule**: View and track all your bookings
- 📧 **Contact Support**: Get in touch with the support team

### Admin Features

- ➕ **Add Venues**: Create and manage venue listings
- 🎪 **Add Events**: Organize and publish events
- 📋 **Booking Management**: View and manage all bookings
- 🔔 **Notifications**: Send cancellation and event notifications
- 💰 **Collection Tracking**: Monitor payment collections
- 🔍 **Search & Filter**: Advanced search for bookings and venues
- 📊 **Dashboard**: Overview of all activities

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **API Integration**: WeatherAPI for weather forecasting
- **Version Control**: Git
- **Package Manager**: npm

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/venuevista.git
   cd venuevista
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure API Keys**
   - Get your API key from [WeatherAPI](https://www.weatherapi.com/)
   - Update the API key in `profile.js`:
     ```javascript
     const apiKey = "your_api_key_here";
     ```

4. **Run the application**
   ```bash
   npm start
   ```
   Or simply open `LandingPage.html` in your browser.

## 🚀 Usage

### For Users

1. **Sign Up/Login**
   - Navigate to the landing page
   - Create a new account or login with existing credentials

2. **Search Venues**
   - Use the ground searching feature
   - Filter by location, date, and availability

3. **Book a Venue**
   - Select your desired venue
   - Choose date and time
   - Complete the payment process

4. **Check Weather**
   - Go to your profile
   - Enter location and date
   - View weather forecast for your booking date

### For Admins

1. **Admin Login**
   - Access the admin panel via `admin_log_in.html`
   - Use admin credentials to login

2. **Manage Venues**
   - Add new venues with details and images
   - Edit existing venue information

3. **Manage Events**
   - Create new events
   - Send notifications to users

4. **Handle Bookings**
   - View all bookings
   - Approve or cancel bookings
   - Track payment collections

## 📁 Project Structure

```
VenueVista/
│
├── 📂 user/                          # User Module
│   ├── dashboard.html                # User dashboard
│   ├── dashboard.js
│   ├── dashboard.css
│   ├── profile.html                  # User profile with weather integration
│   ├── profile.js
│   ├── profile.css
│   ├── GroundSearching.html          # Ground search page
│   ├── GroundSearching.js
│   ├── GroundSearching.css
│   ├── ground_searching_details.html # Search result details
│   ├── ground_searching_details.js
│   ├── ground_searching_details.css
│   ├── ground_details.html           # Individual ground details
│   ├── ground_details.js
│   ├── ground_details.css
│   ├── booking.html                  # Booking management
│   ├── booking.js
│   ├── booking.css
│   ├── search_booking.html           # Search bookings
│   ├── search_booking.js
│   ├── search_booking.css
│   ├── EventDetails1.html            # Event details
│   ├── EventDetails1.js
│   ├── EventDetails1.css
│   ├── Schedule.html                 # Booking schedule
│   ├── Schedule.js
│   ├── Schedule.css
│   ├── payment.html                  # Payment processing
│   ├── payment.js
│   ├── payment.css
│   ├── EventPayment.html             # Event payment
│   ├── EventPayment.js
│   ├── EventPayment.css
│   ├── search_payment.html           # Payment search
│   └── search_payment.js
│
├── 📂 admin/                         # Admin Module
│   ├── admin_log_in.html             # Admin login
│   ├── admin_log_in.js
│   ├── admin_log_in.css
│   ├── admin_add_venue.html          # Add new venue
│   ├── admin_add_venue.js
│   ├── admin_add_venue.css
│   ├── admin_add_event.html          # Add new event
│   ├── admin_add_event.js
│   ├── admin_add_event.css
│   ├── admin_booking.html            # Manage bookings
│   ├── admin_booking.js
│   ├── admin_booking.css
│   ├── admin_ground_booked.html      # Booked grounds view
│   ├── admin_ground_booked.css
│   ├── admin_search_ground.html      # Search grounds
│   ├── admin_search_ground.js
│   ├── admin_search_ground.css
│   ├── admin_collection.html         # Payment collection
│   ├── admin_collection.js
│   ├── admin_collection.css
│   ├── admin_event_noti.html         # Event notifications
│   ├── admin_event_noti.js
│   ├── admin_event_noti.css
│   ├── admin_cancel_notification.html # Cancellation notifications
│   ├── admin_cancel_notification.js
│   └── admin_cancel_notification.css
│
├── 📂 auth/                          # Authentication Module
│   ├── SignUp.html                   # User registration
│   ├── SignUp.js
│   ├── SignUp.css
│   ├── user_login.html               # User login
│   ├── forget_pass_mobile.html       # Password recovery
│   ├── forget_pass_mobile.css
│   ├── ForgottenPasswordOTP.html     # OTP verification
│   └── forgottenPasswordOTP.css
│
├── 📂 pages/                         # Static Pages
│   ├── About.html                    # About us
│   ├── about.css
│   ├── CONTACTUS.html                # Contact page
│   ├── ContactUs.css
│   ├── FAQPAGE.html                  # FAQ page
│   └── faqpage.css
│
├── 📂 public/                        # Static Assets
│   ├── css/
│   │   └── LandingPage.css
│   └── images/
│
├── 📂 uploads/                       # User Uploads
│   └── (venue images, user files)
│
├── 🏠 LandingPage.html               # Main landing page
├── LamdingPage.js
├── index.js                          # Main entry point
├── style.js                          # Global scripts
├── styles.css                        # Global styles
├── package.json                      # Project dependencies
├── README.md                         # Documentation
└── .gitignore (recommended)
```

### 📂 Module Structure

#### 👤 User Module (`/user`)

Complete user interface including dashboard, profile, venue search, booking, events, and payment processing. Includes weather integration for booking dates.

#### 👨‍💼 Admin Module (`/admin`)

Full admin panel for managing venues, events, bookings, notifications, and payment collections.

#### 🔐 Auth Module (`/auth`)

User authentication flows including signup, login, password recovery, and OTP verification.

#### 📄 Pages Module (`/pages`)

Static information pages like About, Contact, and FAQ.

#### 🎨 Public (`/public`)

Static assets like CSS files, images, and other media resources.

#### 📤 Uploads (`/uploads`)

Directory for user-uploaded content and venue images.

## 🌐 API Integration

### WeatherAPI

The application integrates with [WeatherAPI](https://www.weatherapi.com/) to provide weather forecasts for booking dates.

**Features:**

- Real-time weather data
- 7-day forecast
- Temperature, humidity, and weather conditions
- Location-based search

**Usage in Code:**

```javascript
const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&dt=${date}`;
```

## 📸 Screenshots

_Add screenshots of your application here_

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - _Initial work_

## 🙏 Acknowledgments

- WeatherAPI for weather data
- All contributors who helped with the project
- Icons and images from respective sources

## 📞 Contact

For any queries or support, please contact us through the Contact Us page or email at support@venuevista.com

---

Made with ❤️ by VenueVista Team
