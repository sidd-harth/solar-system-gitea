# Solar System Web Application

A Node.js/Express web application backed by MongoDB that serves information about planets in the Solar System, complete with Mocha/Chai unit tests, JUnit XML reporting, and Docker support for CI/CD pipelines.

---

## Prerequisites

- **OS:** Ubuntu 20.04 / 22.04 / 24.04
- **Node.js:** `v26.15.1` (managed via NVM)
- **Database:** MongoDB Atlas cluster or local MongoDB instance
- **Docker:** (Optional) For building and running the containerized app

---

## 1. Install Node.js & npm (via NVM)

Install `curl`, set up NVM (Node Version Manager), and install Node.js `26.15.1`:

```bash
sudo apt update && sudo apt install -y curl
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
source ~/.bashrc

nvm install 26.15.1
nvm use 26.15.1
nvm alias default 26.15.1
```

Verify the installation:

```bash
node -v   # Should output v26.15.1
npm -v    # Should output 11.21.3
```

---

## 2. Project Setup & Dependency Installation

Clone the repository, navigate into the project directory, and install dependencies from `package-lock.json`:

```bash
cd /root/solar-system
npm ci
```

*(Note: If setting up or upgrading dependencies from scratch, use `mocha@10` for compatibility with `mocha-junit-reporter`, alongside `mongoose@latest`, `nyc@latest`, `chai@4`, and `chai-http@latest`:)*

```bash
rm -rf node_modules package-lock.json
npm uninstall istanbul
npm install mongoose@latest
npm install --save-dev mocha@10 nyc@latest chai@4 chai-http@latest
```

### Compatibility Fixes for Modern Packages

#### 1. `app-test.js` (`chai-http@5+` ES Module Export)
Because `chai-http@5+` uses ES module exports, ensure the top of `app-test.js` imports `.default` without declaring `chaiHttp` twice:

```javascript
let mongoose = require("mongoose");
let server = require("./app");
let chai = require("chai");
let chaiHttpModule = require("chai-http");
const chaiHttp = chaiHttpModule.default || chaiHttpModule;

// Assertion
chai.should();
chai.use(chaiHttp);
```

#### 2. `app.js` (`mongoose@7+` Promise-Based Connection)
Modern Mongoose no longer accepts callbacks in `mongoose.connect()` or model queries (`findOne`). Replace the legacy callback block in `app.js` with `.then()` and `.catch()`:

```javascript
mongoose.connect(process.env.MONGO_URI, {
    user: process.env.MONGO_USERNAME,
    pass: process.env.MONGO_PASSWORD
})
.then(() => {
    console.log("MongoDB Connection Successful");
})
.catch((err) => {
    console.log("error!! " + err);
});
```

---

## 3. Database Configuration (`app.js` & `Dockerfile`)

### MongoDB Connection
If your `app.js` uses environment variables for MongoDB, export them before running tests or starting the server:

```bash
export MONGO_URI="mongodb+srv://supercluster.d83jj.mongodb.net/superData"
export MONGO_USERNAME="superuser"
export MONGO_PASSWORD="SuperPassword"
```

*(If credentials are configured directly inside `app.js`, you can skip exporting these variables.)*

---

## 4. Running Unit Tests

Run the Mocha/Chai test suite (defaults to port `3001`):

```bash
npm test
```

- **Exit Code Check:** Run `echo $?` (`0` indicates all tests passed).
- **Test Report:** Generates `test-results.xml` in the project root for CI tools like Jenkins.

---

## 5. Starting the Application

### Run Locally via Node
Start the Express server on port `3001`:

```bash
npm start
```

### Run via Docker
Build the image and run the container mapped to port `3001`:

```bash
docker build -t solar-system:latest .
docker run -d -p 3001:3001 solar-system:latest
```

Open your browser and visit `http://<server-ip>:3001` to view the application.

---

## 6. Jenkins CI/CD Pipeline Example

```groovy
pipeline {
    agent any
    tools {
        nodejs 'NodeJS 26.15.1'
    }
    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }
        stage('Unit Testing') {
            steps {
                sh 'npm test'
            }
            post {
                always {
                    junit 'test-results.xml'
                }
            }
        }
    }
}
```
