document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navLinks = document.getElementById('navLinks');
    const loginLink = document.getElementById('loginLink');
    const logoutLink = document.getElementById('logoutLink');
    const homeLink = document.getElementById('homeLink');

    const loginPage = document.getElementById('loginPage');
    const homePage = document.getElementById('homePage');
    const bookingPage = document.getElementById('bookingPage');
    const paymentPage = document.getElementById('paymentPage');

    const loginForm = document.getElementById('loginForm');
    const bookingForm = document.getElementById('bookingForm');
    const paymentForm = document.getElementById('paymentForm');
    const backButton = document.getElementById('backButton');

    const hotelsGrid = document.getElementById('hotelsGrid');
    const bookingHeader = document.getElementById('bookingHeader');

    // Hotels Data
    const hotels = [
        {
            id: 1,
            name: "Luxury Mountain Resort",
            price: 299,
            image: "Luxury Mountain Resort.jpg",
            description: "Experience luxury in the heart of the mountains with stunning views and premium amenities."
        },
        {
            id: 2,
            name: "Beachfront Paradise",
            price: 399,
            image: "Beachfront Paradise.webp",
            description: "Wake up to ocean views in our exclusive beachfront villas with private pools."
        },
        {
            id: 3,
            name: "City Skyline Suites",
            price: 199,
            image: "City Skyline Suites.webp",
            description: "Modern suites in the heart of the city with easy access to all major attractions."
        },
        {
            id: 4,
            name: "Rustic Country Inn",
            price: 149,
            image: "Rustic Country Inn.jpg",
            description: "A cozy retreat in the countryside with charming decor and warm hospitality."
        },
        {
            id: 5,
            name: "Tropical Island Escape",
            price: 499,
            image: "Tropical Island Escape.avif",
            description: "Relax in overwater bungalows surrounded by crystal-clear waters and white sandy beaches."
        },
        {
            id: 6,
            name: "Historic Castle Hotel",
            price: 349,
            image: "Historic Castle Hotel.webp",
            description: "Step back in time with a stay in this beautifully restored historic castle."
        },
        {
            id: 7,
            name: "Ski Chalet Retreat",
            price: 249,
            image: "Ski Chalet Retreat.jpg",
            description: "Perfect for winter sports enthusiasts, with direct access to ski slopes and cozy fireplaces."
        },
        {
            id: 8,
            name: "Desert Oasis Resort",
            price: 299,
            image: "Desert Oasis Resort.jpg",
            description: "A luxurious escape in the middle of the desert with stunning sunsets and spa services."
        },
        {
            id: 9,
            name: "Lakeside Cabin Getaway",
            price: 179,
            image: "Lakeside Cabin Getaway.jpg",
            description: "Enjoy peaceful lakeside views and outdoor activities in a serene natural setting."
        },
        {
            id: 10,
            name: "Boutique Urban Hotel",
            price: 229,
            image: "Boutique Urban Hotel.webp",
            description: "A stylish and intimate hotel in the heart of the city, perfect for urban explorers."
        }
    ];

    // State
    let currentUser = null;
    let selectedHotel = null;
    let bookingDetails = null;

    // Event Listeners
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('home');
    });

    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('login');
    });

    logoutLink.addEventListener('click', (e) => {
        e.preventDefault();
        handleLogout();
    });

    backButton.addEventListener('click', (e) => {
        e.preventDefault();
        showPage('home');
    });

    loginForm.addEventListener('submit', handleLogin);
    bookingForm.addEventListener('submit', handleBooking);
    paymentForm.addEventListener('submit', handlePayment);

    // Initialize
    checkAuthState();
    renderHotels();

    // Functions
    function checkAuthState() {
        currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
        updateNavState();
    }

    function updateNavState() {
        loginLink.style.display = currentUser ? 'none' : 'flex';
        logoutLink.style.display = currentUser ? 'flex' : 'none';
    }

    function showPage(page) {
        [loginPage, homePage, bookingPage, paymentPage].forEach(p => p.style.display = 'none');
        if (page === 'login') loginPage.style.display = 'block';
        else if (page === 'home') homePage.style.display = 'block';
        else if (page === 'booking') bookingPage.style.display = 'block';
        else if (page === 'payment') paymentPage.style.display = 'block';
    }

    function renderHotels() {
        hotelsGrid.innerHTML = hotels.map(hotel => `
            <div class="hotel-card" data-id="${hotel.id}">
                <img src="${hotel.image}" alt="${hotel.name}" class="hotel-image">
                <div class="hotel-content">
                    <h3 class="hotel-title">${hotel.name}</h3>
                    <p class="hotel-price">$${hotel.price}/night</p>
                    <p class="hotel-description">${hotel.description}</p>
                    <button class="btn book-btn">Book Now</button>
                </div>
            </div>
        `).join('');

        // Add event listeners to book buttons
        document.querySelectorAll('.book-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const hotelCard = e.target.closest('.hotel-card');
                const hotelId = parseInt(hotelCard.dataset.id);
                selectedHotel = hotels.find(h => h.id === hotelId);
                showBookingPage();
            });
        });
    }

    function showBookingPage() {
        if (!currentUser) {
            alert('Please log in to book a hotel.');
            showPage('login');
            return;
        }

        bookingHeader.innerHTML = `
            <img src="${selectedHotel.image}" alt="${selectedHotel.name}" class="booking-image">
            <div class="booking-details">
                <h2>${selectedHotel.name}</h2>
                <p class="hotel-price">$${selectedHotel.price}/night</p>
                <p>${selectedHotel.description}</p>
            </div>
        `;
        showPage('booking');
    }

    function handleLogin(e) {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;

        // Simple validation
        if (!email || !password) {
            showError('loginError', 'Please fill in all fields');
            return;
        }

        // Mock authentication
        currentUser = { email };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateNavState();
        showPage('home');
        loginForm.reset();
    }

    function handleBooking(e) {
        e.preventDefault();
        const formData = new FormData(bookingForm);
        const checkin = formData.get('checkin');
        const checkout = formData.get('checkout');
        const guests = formData.get('guests');
        const roomType = formData.get('roomType');

        // Debugging: Log form data
        console.log('Check-in:', checkin);
        console.log('Check-out:', checkout);
        console.log('Guests:', guests);
        console.log('Room Type:', roomType);

        // Validation
        if (!checkin || !checkout || !guests) {
            showError('bookingError', 'Please fill in all required fields');
            return;
        }

        // Convert check-in and check-out dates to Date objects
        const checkinDate = new Date(checkin);
        const checkoutDate = new Date(checkout);

        // Ensure check-out date is after check-in date
        if (checkoutDate <= checkinDate) {
            showError('bookingError', 'Check-out date must be after check-in date');
            return;
        }

        // Calculate the number of nights
        const timeDifference = checkoutDate - checkinDate; // Difference in milliseconds
        const nights = Math.ceil(timeDifference / (1000 * 60 * 60 * 24)); // Convert to days

        // Calculate total price
        const totalPrice = selectedHotel.price * nights;

        // Debugging: Log calculated values
        console.log('Number of Nights:', nights);
        console.log('Total Price:', totalPrice);

        // Store booking details
        bookingDetails = {
            hotel: selectedHotel,
            checkin,
            checkout,
            guests,
            roomType,
            totalPrice
        };

        // Proceed to payment page
        showPage('payment');
    }

    function handlePayment(e) {
        e.preventDefault();
        const cardNumber = paymentForm.querySelector('#cardNumber').value;
        const expiryDate = paymentForm.querySelector('#expiryDate').value;
        const cvc = paymentForm.querySelector('#cvc').value;

        // Simple validation
        if (!cardNumber || !expiryDate || !cvc) {
            showError('paymentError', 'Please fill in all payment details');
            return;
        }

        // Mock payment processing
        setTimeout(() => {
            // Display a success message on the page
            const paymentContainer = document.getElementById('paymentPage');
            paymentContainer.innerHTML = `
                <div class="payment-success">
                    <h2>Payment Successful!</h2>
                    <img src="p2.jpg" alt="Payment Successful" class="success-image">
                    <p>Thank you for booking with us!</p>
                    <div class="feedback-form">
                        <h3>We'd love your feedback!</h3>
                        <form id="feedbackForm">
                            <label for="rating">Rating:</label>
                            <select id="rating" name="rating" required>
                                <option value="5">5 - Excellent</option>
                                <option value="4">4 - Very Good</option>
                                <option value="3">3 - Good</option>
                                <option value="2">2 - Fair</option>
                                <option value="1">1 - Poor</option>
                            </select>
                            <label for="comments">Comments:</label>
                            <textarea id="comments" name="comments" rows="4" placeholder="Tell us about your experience..."></textarea>
                            <button type="submit" class="btn">Submit Feedback</button>
                        </form>
                    </div>
                    <button class="btn" id="backToHomeButton">Back to Home</button>
                </div>
            `;

            // Add event listener to the feedback form
            const feedbackForm = document.getElementById('feedbackForm');
            feedbackForm.addEventListener('submit', handleFeedback);

            // Add event listener to the "Back to Home" button
            const backToHomeButton = document.getElementById('backToHomeButton');
            backToHomeButton.addEventListener('click', () => {
                showPage('home'); // Redirect to the home page
            });

            // Display the booking details in an alert
            alert(`Payment successful!
                Hotel: ${bookingDetails.hotel.name}
                Dates: ${bookingDetails.checkin} to ${bookingDetails.checkout}
                Guests: ${bookingDetails.guests}
                Room Type: ${bookingDetails.roomType}
                Total Price: $${bookingDetails.totalPrice}
            `);

            // Reset forms
            bookingForm.reset();
            paymentForm.reset();
        }, 1000); // Simulate a 1-second delay
    }

    function handleFeedback(e) {
        e.preventDefault();
        const feedbackForm = e.target;
        const rating = feedbackForm.querySelector('#rating').value;
        const comments = feedbackForm.querySelector('#comments').value;

        // Log feedback data (you can send this to a server instead)
        console.log('Feedback Submitted:');
        console.log('Rating:', rating);
        console.log('Comments:', comments);

        // Display a thank you message
        alert('Thank you for your feedback!');

        // Optionally, reset the feedback form
        feedbackForm.reset();
    }

    function handleLogout() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateNavState();
        showPage('login');
    }

    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            setTimeout(() => errorElement.style.display = 'none', 3000);
        }
    }
});
// ===== FEEDBACK SUBMISSION HANDLER =====
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const rating = document.getElementById('feedbackRating').value;
    const comments = document.getElementById('feedbackComments').value;
    const errorElement = document.getElementById('feedbackError');

    // Validate feedback
    if (!comments.trim()) {
        errorElement.textContent = 'Please share your experience in the comments';
        errorElement.style.display = 'block';
        return;
    }

    showLoading(true);

    // Simulate API call
    setTimeout(() => {
        showLoading(false);
        
        // Show success message
        document.getElementById('feedbackSuccess').style.display = 'block';
        errorElement.style.display = 'none';
        
        // Reset form
        e.target.reset();
        
        // Redirect to home after 3 seconds
        setTimeout(() => {
            document.getElementById('feedbackSuccess').style.display = 'none';
            window.location.href = 'index.html'; // Adjust as needed
        }, 3000);
    }, 1500);
});

// ===== RATING SELECTION =====
const ratingButtons = document.querySelectorAll('.rating-btn');
let selectedRating = 5; // Default to "Excellent"

ratingButtons.forEach(button => {
    button.addEventListener('click', function() {
        ratingButtons.forEach(btn => btn.classList.remove('selected'));
        this.classList.add('selected');
        selectedRating = parseInt(this.textContent);
    });
});

// ===== UTILITY FUNCTIONS =====
function showLoading(show) {
    document.getElementById('loadingSpinner').style.display = show ? 'flex' : 'none';
}