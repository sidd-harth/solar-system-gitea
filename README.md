# Solar System Web Application

A Node.js/Express web application backed by MongoDB that serves information about planets in the Solar System, complete with Mocha/Chai unit tests, JUnit XML reporting, and Docker support for CI/CD pipelines.

---

## Prerequisites

- **OS:** Ubuntu 20.04 / 22.04 / 24.04
- **Node.js:** `v18.20.4` (managed via NVM)
- **Database:** MongoDB Atlas cluster or local MongoDB instance
- **Docker:** (Optional) For building and running the containerized app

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

## 3. Port & Database Configuration (`app.js` & `Dockerfile`)

### Change Default Port from `3000` to `3001`
To avoid port conflicts (such as Gitea running on port `3000`), update both `app.js` and `Dockerfile` to use port `3001`:

```bash
sed -i 's/3000/3001/g' app.js
sed -i 's/3000/3001/g' Dockerfile
```

In `app.js`, the server listener should look like:

```javascript
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log("Server successfully running on port - " + PORT);
});
```

And in `Dockerfile`:

```dockerfile
EXPOSE 3001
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
stage('Install Dependencies') {
    steps {
        sh 'npm install'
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
```



