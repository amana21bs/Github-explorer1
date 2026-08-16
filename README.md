# GitHub Explorer 🔎

A modern and responsive GitHub profile explorer built with React and the GitHub REST API. Search for GitHub users, explore their profile information, and browse their latest repositories through a clean and interactive interface.

## 🌐 Live Demo

[View GitHub Explorer](https://github-explorer1-red.vercel.app/)

## ✨ Features

- 🔎 Search GitHub users by username
- 👤 Display GitHub profile information dynamically
- 📊 Show followers, following, and public repository statistics
- 📚 Display the user's latest repositories
- 🔍 Filter repositories by name
- ⏳ Loading state while fetching API data
- ⚠️ User-friendly error messages
- 🌙 Dark and Light mode
- 💾 Theme preference saved using Local Storage
- ⚡ Debounced search input for better performance
- 📱 Fully responsive design
- ♿ Accessible form labels and interactive elements
- 🔗 Direct links to GitHub profiles and repositories

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- GitHub REST API
- Fetch API
- Vite
- Local Storage

## 🔗 API

This project uses the official GitHub REST API to retrieve public user and repository information.


## ⚡ Performance

The application includes a debounce mechanism that waits for a short period after the user stops typing before updating the search value. This helps reduce unnecessary search processing and provides a smoother user experience.


## 📸 Preview

![GitHub Explorer Preview](Screenshot1.png)

![GitHub Explorer Preview](Screenshot2.png)


## 🎨 UI & Design

The interface was designed with a modern developer-focused visual style featuring:

-Professional indigo color palette

-Dark and Light themes

-Subtle glassmorphism

-Smooth hover and focus effects

-Responsive layouts

-Clean typography

-Mobile-first considerations

## 🧪 Error Handling

The application handles common situations such as:

-Empty username input
-GitHub user not found
-Repository loading failure
-No repositories matching the filter

Clear messages are displayed to help users understand what went wrong.


## 👨‍💻 Author

B.S. Amana - Front-End Developer Intern