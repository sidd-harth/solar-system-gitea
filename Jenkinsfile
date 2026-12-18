pipeline {
  agent any

  options {
    // Prevents Jenkins from checking out code before our Clean Workspace stage runs
    skipDefaultCheckout()
  }

  tools {
    nodejs 'nodejs'
  }

  environment {
     MONGO_URI = "mongodb+srv://supercluster.d83jj.mongodb.net/superData"
  }

  stages {

    stage('Clean Workspace') {
      steps {
        deleteDir()
      }
    }

    stage('Checkout SCM') {
      steps {
        git branch: "${params.BRANCH_NAME}", url: 'https://github.com/azdn949-org/solar-system.git'
      }
    }
    
    stage('VM Node Version') {
      steps {
        sh '''
          node -v
          npm -v
        '''
      }
    }

    stage('Installing Dependencies') {
      steps {
        sh 'npm ci'
      }
    }

//npm audit --audit-level=critical
stage('Dependency Scanning') {
  parallel {
    stage('NPM Dependency Audit') {
      steps {
        sh 'npm audit --omit=dev --audit-level=critical'
        sh 'echo $?'
      }
    }

    stage('OWASP Dependency Check') {
      steps {

        echo "OWASP Dependency Check"
        // dependencyCheck additionalArguments: '''
        //   --scan ./
        //   --out ./
        //   --format 'ALL'
        //   --prettyPrint
        // ''', odcInstallation: 'owasp'

        // dependencyCheckPublisher failedTotalCritical: 1,
        //                           pattern: 'dependency-check-report.xml',
        //                           stopBuild: true

        // junit(
        //   allowEmptyResults: true,
        //   keepProperties: true,
        //   testResults: 'dependency-check-junit.xml'
        // )

        // publishHTML(
        //   allowMissing: true,
        //   alwaysLinkToLastBuild: true,
        //   keepAll: true,
        //   reportDir: './',
        //   reportFiles: 'dependency-check-jenkins.html',
        //   reportName: 'Dependency Check HTML Report',
        //   useWrapperFileDirectly: true
        // )
        }
     }

    } //paralle stage end
  } //stage Dependency Scanning end

 stage('Unit Testing') {
      steps {
        withCredentials([
          usernamePassword(
            credentialsId: 'mongo-db-credentials',
            usernameVariable: 'MONGO_USERNAME',
            passwordVariable: 'MONGO_PASSWORD'
          )
        ]) {
          sh 'npm test'
        }
      }
      post {
        always {
          junit allowEmptyResults: true, testResults: '**/test-results.xml'
        }
      }
    }

    
  } //stages end
}//pipleine end
