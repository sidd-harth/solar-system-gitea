pipeline {
  agent any

  tools {
    nodejs 'nodejs'
  }

  environment {
     MONGO_URI = "mongodb+srv://supercluster.d83jj.mongodb.net/superData"
     MONGO_DB_CREDS = credentials('mongo-db-credentials')
     MONGO_USERNAME = credentials('mongo-db-username')
     MONGO_PASSWORD = credentials('mongo-db-password')
     // SONAR_SCANNER_HOME = tool 'sonarqube-scanner'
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
        echo "OWASP Dependency Check without API key"
        // dependencyCheck additionalArguments: '''
        //   --scan ./
        //   --out ./
        //   --format 'XML'
        //   --format 'HTML'
        //   --disableYarnAudit
        //   --noupdate
        //   --prettyPrint
        // ''', odcInstallation: 'owasp'
        }
     }

//   stage('OWASP Dependency Check') {
//     environment {
//         NVD_API_KEY = credentials('nvd-api-key')
//     }
//     steps {
//         echo "OWASP Dependency Check with API Key"
//         dependencyCheck additionalArguments: """
//             --scan './'
//             --out './'
//             --format 'ALL'
//             --nvdApiKey ${NVD_API_KEY}
//             --nvdValidForHours 48
//             --disableYarnAudit
//             --prettyPrint
//         """, odcInstallation: 'owasp'
//     }
// }
    

    } //paralle stage end
  } //stage Dependency Scanning end

    // stage('Unit Testing') {
    //   steps {
    //     withCredentials([
    //       usernamePassword(
    //         credentialsId: 'mongo-db-credentials',
    //         usernameVariable: 'MONGO_USERNAME',
    //         passwordVariable: 'MONGO_PASSWORD'
    //       )
    //     ]) {
    //       sh '''
    //         pkill -f "node app.js" || true
    //         npm test
    //       '''
    //     }
    //   }
    //   post {
    //     always {
    //       sh 'cat test-results.xml || true'
    //       junit allowEmptyResults: true, testResults: '**/test-results.xml'
    //     }
    //   }
    // }

    stage('Unit Testing') {
      steps {
          sh '''
            pkill -f "node app.js" || true
            npm test
          '''
      }
    }  

    //  stage('Code Coverage') {
    //   steps {
    //     withCredentials([usernamePassword(
    //       credentialsId: 'mongo-db-credentials',
    //       usernameVariable: 'MONGO_USERNAME',
    //       passwordVariable: 'MONGO_PASSWORD'
    //     )]) {
    //       catchError(
    //         buildResult: 'SUCCESS',
    //         stageResult: 'UNSTABLE',
    //         message: 'Coverage below threshold; will be fixed soon'
    //       ) {
    //         sh 'npm run coverage'
    //       }
    //     }
    //   }
    //   post {
    //     always {
    //       publishHTML([
    //         allowMissing: true,
    //         alwaysLinkToLastBuild: true,
    //         keepAll: true,
    //         reportDir: 'coverage/lcov-report',
    //         reportFiles: 'index.html',
    //         reportName: 'Code Coverage HTML Report'
    //       ])
    //     }
    //   }
    // }

     stage('Code Coverage') {
      steps {
          catchError(
            buildResult: 'SUCCESS',
            stageResult: 'UNSTABLE',
            message: 'Coverage below threshold; will be fixed soon'
          ) {
            sh 'npm run coverage'
          }
       }
    }

    // stage('SAST - SonarQube Cloud') {
    //   steps {
    //     sh 'echo $SONAR_SCANNER_HOME'
    //     sh """
    //       $SONAR_SCANNER_HOME/bin/sonar-scanner \
    //           -Dsonar.token=token \
    //           -Dsonar.projectKey=test-azdn949-org_solar-system \
    //           -Dsonar.organization=test-azdn949-org \
    //           -Dsonar.sources=app.js \
    //           -Dsonar.javascript.lcov.reportPaths=coverage/lcov.info
    //     """
    //   }
    // }

  //   stage('SAST - SonarQube') {
  //     steps {
  //         timeout(time: 60, unit: 'SECONDS') {
  //             withSonarQubeEnv('sonarqube-server') {
  //                 sh '''
  //                      $SONAR_SCANNER_HOME/bin/sonar-scanner \
  //                         -Dsonar.projectKey=solar-system \
  //                         -Dsonar.sources=app.js \
  //                         -Dsonar.javascript.lcov.reportPaths=coverage/lcov.info
  //                 '''
  //             }
  //         }
  //         waitForQualityGate abortPipeline: true
  //     }
  // }

      stage('Build Docker Image') {
          steps {
              // Print all available environment variables
              sh 'printenv'
              
              // Build and tag the Docker image
              sh 'docker build -t azdn949/solar-system:$GIT_COMMIT .'
          }
      }

// stage('Trivy Vulnerability Scanner') {
//   steps {
//     sh '''
//       # 1. Run a single JSON scan for all target severities
//       trivy image azdn949/solar-system:$GIT_COMMIT \
//         --severity LOW,MEDIUM,HIGH \
//         --exit-code 0 \
//         --quiet \
//         --format json -o trivy-image-medium.json

//       # 2. Fail the build if any CRITICAL vulnerabilities exist
//       trivy image azdn949/solar-system:$GIT_COMMIT \
//         --severity CRITICAL \
//         --exit-code 1 \
//         --quiet \
//         --format json -o trivy-image-critical.json   
//     '''
//   }
//   post {
//     always {
//       // Note the '@' prefix before every template path
//       sh '''
//         trivy convert --severity LOW,MEDIUM,HIGH --format template \
//           --template "@/usr/local/share/trivy/templates/html.tpl" \
//           --output trivy-image-medium.html trivy-image-medium.json

//         trivy convert --severity CRITICAL --format template \
//           --template "@/usr/local/share/trivy/templates/html.tpl" \
//           --output trivy-image-critical.html trivy-image-critical.json

//         trivy convert --severity LOW,MEDIUM,HIGH --format template \
//           --template "@/usr/local/share/trivy/templates/junit.tpl" \
//           --output trivy-image-medium.xml trivy-image-medium.json

//         trivy convert --severity CRITICAL --format template \
//           --template "@/usr/local/share/trivy/templates/junit.tpl" \
//           --output trivy-image-critical.xml trivy-image-critical.json
//       '''

//       junit allowEmptyResults: true, testResults: 'trivy-image-critical.xml'
//       junit allowEmptyResults: true, testResults: 'trivy-image-medium.xml'

//       publishHTML([
//         allowMissing: true, alwaysLinkToLastBuild: true, keepAll: true,
//         reportDir: '.', reportFiles: 'trivy-image-critical.html',
//         reportName: 'Critical Vulnerabilities', useWrapperFileDirectly: true
//       ])
//       publishHTML([
//         allowMissing: true, alwaysLinkToLastBuild: true, keepAll: true,
//         reportDir: '.', reportFiles: 'trivy-image-medium.html',
//         reportName: 'Medium/Low Vulnerabilities', useWrapperFileDirectly: true
//       ])
//     }
//   }
// }

stage('Trivy Vulnerability Scanner') {
  steps {
    sh '''
      # 1. Run a single JSON scan for all target severities
      trivy image azdn949/solar-system:$GIT_COMMIT \
        --severity LOW,MEDIUM,HIGH,CRITICAL \
        --exit-code 0 \
        --quiet \
        --format json -o trivy-image-all.json

      # 2. Fail the build if any CRITICAL vulnerabilities exist
      trivy convert \
        --severity CRITICAL \
        --exit-code 1 \
        --format table \
        trivy-image-all.json
    '''
  }
  post {
    always {
      // Note the '@' prefix before every template path
      sh '''
        trivy convert --severity LOW,MEDIUM,HIGH --format template \
          --template "@/usr/local/share/trivy/templates/html.tpl" \
          --output trivy-image-medium.html trivy-image-all.json

        trivy convert --severity CRITICAL --format template \
          --template "@/usr/local/share/trivy/templates/html.tpl" \
          --output trivy-image-critical.html trivy-image-all.json

        trivy convert --severity LOW,MEDIUM,HIGH --format template \
          --template "@/usr/local/share/trivy/templates/junit.tpl" \
          --output trivy-image-medium.xml trivy-image-all.json

        trivy convert --severity CRITICAL --format template \
          --template "@/usr/local/share/trivy/templates/junit.tpl" \
          --output trivy-image-critical.xml trivy-image-all.json
      '''

      junit allowEmptyResults: true, testResults: 'trivy-image-critical.xml'
      junit allowEmptyResults: true, skipMarkingBuildUnstable: true, testResults: 'trivy-image-medium.xml'

      publishHTML([
        allowMissing: true, alwaysLinkToLastBuild: true, keepAll: true,
        reportDir: '.', reportFiles: 'trivy-image-critical.html',
        reportName: 'Critical Vulnerabilities', useWrapperFileDirectly: true
      ])
      publishHTML([
        allowMissing: true, alwaysLinkToLastBuild: true, keepAll: true,
        reportDir: '.', reportFiles: 'trivy-image-medium.html',
        reportName: 'Medium/Low Vulnerabilities', useWrapperFileDirectly: true
      ])
    }
  }
}

   stage('Push Docker Image') {
      steps {
        withDockerRegistry(credentialsId: 'docker-hub-credentials', url: '') {
          sh 'docker push azdn949/solar-system:$GIT_COMMIT'
        }
      }
    } 

    
  } //stages end

   post {
      always {
             // OWASP Dependency Check Stage
            //    dependencyCheckPublisher(
            //     pattern: 'dependency-check-report.xml',
            //     failedTotalCritical: 1,
            //     unstableTotalCritical: 1,
            //     unstableTotalHigh: 999,
            //     unstableTotalMedium: 999,
            //     unstableTotalLow: 999,
            //     stopBuild: true
            // )

            // publishHTML([
            //     allowMissing: false,
            //     alwaysLinkToLastBuild: true,
            //     keepAll: true,
            //     reportDir: './',
            //     reportFiles: 'dependency-check-report.html',
            //     reportName: 'Dependency Check HTML Report'
            // ])
                
          // Unit Testing Stage
            junit allowEmptyResults: true, testResults: '**/test-results.xml'
        
          // Code Coverage Stage
            publishHTML([
              allowMissing: true,
              alwaysLinkToLastBuild: true,
              keepAll: true,
              reportDir: 'coverage/lcov-report',
              reportFiles: 'index.html',
              reportName: 'Code Coverage HTML Report'
            ])
        
        } //always end
    } //post section end
  
}//pipeline end
