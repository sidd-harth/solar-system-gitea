pipeline {
  agent any

  tools {
    nodejs 'nodejs'
  }

  environment {
     MONGO_URI = "mongodb+srv://supercluster.d83jj.mongodb.net/superData"
  }

  stages {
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
        sh '''
          npm install --save-dev mocha@latest nyc@latest
          npm install --save-dev superagent@latest
          rm -rf node_modules package-lock.json
          npm install --no-audit
        '''
        
      }
    }

//npm audit --audit-level=critical
stage('Dependency Scanning') {
  parallel {
    stage('NPM Dependency Audit') {
      steps {
        sh '''
          npm audit --omit=dev'
          echo $?
        '''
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

// stage('Unit Testing') {
//     steps {
//         withCredentials([
//             usernamePassword(
//                 credentialsId: 'mongo-db-credentials',
//                 usernameVariable: 'MONGO_USERNAME',
//                 passwordVariable: 'MONGO_PASSWORD'
//             )
//         ]) {
//             sh 'npm test'
//         }
//         // Archive JUnit XML results
//         junit allowEmptyResults: true, testResults: '**/test-results.xml'
//     }
// }


    
  } //stages end
}//pipleine end
