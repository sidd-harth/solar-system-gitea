# Solar System Web Application

A Node.js/Express web application backed by MongoDB that serves information about planets in the Solar System, complete with Mocha/Chai unit tests and JUnit XML reporting for CI/CD pipelines.

---

## Prerequisites

- **OS:** Ubuntu 20.04 / 22.04 / 24.04
- **Node.js:** `v18.20.4` (managed via NVM)
- **Database:** MongoDB Atlas cluster or local MongoDB instance

---

## 1. Install Node.js & npm (via NVM)

Install `curl`, set up NVM (Node Version Manager), and install Node.js `18.20.4`:

```bash
sudo apt update && sudo apt install -y curl
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.41.0/install.sh | bash
source ~/.bashrc

nvm install 18.20.4
nvm use 18.20.4
nvm alias default 18.20.4
```

Verify the installation:

```bash
node -v   # Should output v18.20.4
npm -v    # Should output 10.7.0
```

---

## 2. Project Setup & Dependency Installation

Clone the repository, navigate into the project directory, and install compatible package versions (`mongoose@6`, `chai@4`, `chai-http@4`, and the `webidl-conversions` override):

```bash
cd /root/solar-system-gitea
rm -rf node_modules package-lock.json

npm pkg delete dependencies.webidl-conversions
npm pkg set overrides.webidl-conversions="^7.0.0"

npm install
npm install mongoose@6
npm install chai@4 chai-http@4 --save-dev
```

---

## 3. Configuration (`app.js` & Environment Variables)

### Port Configuration
If port `3000` is already in use (for example, by Gitea on the same server), ensure `app.js` listens on `process.env.PORT || 3000`:

```javascript
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server successfully running on port - " + PORT);
});
```

### MongoDB Connection
If your `app.js` uses environment variables for MongoDB, export them before running tests or starting the server:

```bash
export MONGO_URI="mongodb+srv://supercluster.d83jj.mongodb.net/superData"   #mongodb+srv://<cluster-url>/<db-name>
export MONGO_USERNAME="superuser"   #<username>
export MONGO_PASSWORD="SuperPassword"  #<password>
```

*(If credentials are configured directly inside `app.js`, you can skip exporting these variables.)*

---

## 4. Running Unit Tests

Run the Mocha/Chai test suite on a free port (e.g., `3001`):

```bash
PORT=3001 npm test
```

- **Exit Code Check:** Run `echo $?` (`0` indicates all tests passed).
- **Test Report:** Generates `test-results.xml` in the project root for CI tools like Jenkins.

---

## 5. Starting the Application

Start the Express server on port `3001`:

```bash
PORT=3001 npm start
```

Open your browser and visit `http://<server-ip>:3001` to view the application. Press `Ctrl + C` to stop the server.

---

## 6. Jenkins CI/CD Pipeline Example

```groovy
stage('Install Dependencies') {
    steps {
        sh 'npm install'
    }
}

stage('Unit Testing') {
    steps {
        sh 'PORT=3001 npm test'
    }
    post {
        always {
            junit 'test-results.xml'
        }
    }
}
```
