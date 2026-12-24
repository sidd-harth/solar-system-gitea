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
     GIT_COMMIT_ID = "03815347acfdc5f41409d1d1dde3ad472bc31b89"  // ece312ad2a236ac62e9b34d543bef4959575575b   
     GITHUB_TOKEN = credentials('github-token')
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

    // stage('Installing Dependencies') { //temp comment
    //   steps {
    //     sh 'npm ci'
    //   }
    // }


// stage('Dependency Scanning') { // temp comment
//   parallel {
//     stage('NPM Dependency Audit') { // temp comment
//       steps {
//         // sh 'npm audit --omit=dev --audit-level=critical'
//         // sh 'echo $?'
//       }
//     }

//     stage('OWASP Dependency Check') {
//       steps {
//         echo "OWASP Dependency Check without API key"
//         // dependencyCheck additionalArguments: '''
//         //   --scan ./
//         //   --out ./
//         //   --format 'XML'
//         //   --format 'HTML'
//         //   --disableYarnAudit
//         //   --noupdate
//         //   --prettyPrint
//         // ''', odcInstallation: 'owasp'
//         }
//      }

// //   stage('OWASP Dependency Check') {
// //     environment {
// //         NVD_API_KEY = credentials('nvd-api-key')
// //     }
// //     steps {
// //         echo "OWASP Dependency Check with API Key"
// //         dependencyCheck additionalArguments: """
// //             --scan './'
// //             --out './'
// //             --format 'ALL'
// //             --nvdApiKey ${NVD_API_KEY}
// //             --nvdValidForHours 48
// //             --disableYarnAudit
// //             --prettyPrint
// //         """, odcInstallation: 'owasp'
// //     }
// // }
    

//     } //paralle stage end
//   } //stage Dependency Scanning end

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

    // stage('Unit Testing') { // temp comment
    //   steps {
    //       sh '''
    //         pkill -f "node app.js" || true
    //         npm test
    //       '''
    //   }
    // }  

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

    //  stage('Code Coverage') {   // temp comment
    //   steps {
    //       catchError(
    //         buildResult: 'SUCCESS',
    //         stageResult: 'UNSTABLE',
    //         message: 'Coverage below threshold; will be fixed soon'
    //       ) {
    //         sh 'npm run coverage'
    //       }
    //    }
    // }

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

  //   stage('SAST - SonarQube') { //temp comment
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

      // stage('Build Docker Image') { //temp comment
      //     steps {
      //         // Print all available environment variables
      //         //sh 'printenv'
              
      //         // Build and tag the Docker image
      //         sh 'docker build -t azdn949/solar-system:$GIT_COMMIT .'
      //     }
      // }

// stage('Trivy Vulnerability Scanner') {  //temp comment
//   steps {
//     sh '''
//       # 1. Run a single JSON scan for all target severities
//       trivy image azdn949/solar-system:$GIT_COMMIT \
//         --severity LOW,MEDIUM,HIGH,CRITICAL \
//         --exit-code 0 \
//         --quiet \
//         --format json -o trivy-image-all.json

//       # 2. Fail the build if any CRITICAL vulnerabilities exist
//       trivy convert \
//         --severity CRITICAL \
//         --exit-code 1 \
//         --format table \
//         trivy-image-all.json
//     '''
//   }
//   post {
//     always {
//       // Note the '@' prefix before every template path
//       sh '''
//         trivy convert --severity LOW,MEDIUM,HIGH --format template \
//           --template "@/usr/local/share/trivy/templates/html.tpl" \
//           --output trivy-image-medium.html trivy-image-all.json

//         trivy convert --severity CRITICAL --format template \
//           --template "@/usr/local/share/trivy/templates/html.tpl" \
//           --output trivy-image-critical.html trivy-image-all.json

//         trivy convert --severity LOW,MEDIUM,HIGH --format template \
//           --template "@/usr/local/share/trivy/templates/junit.tpl" \
//           --output trivy-image-medium.xml trivy-image-all.json

//         trivy convert --severity CRITICAL --format template \
//           --template "@/usr/local/share/trivy/templates/junit.tpl" \
//           --output trivy-image-critical.xml trivy-image-all.json
//       '''

//       junit allowEmptyResults: true, testResults: 'trivy-image-critical.xml'
//       //junit allowEmptyResults: true, skipMarkingBuildUnstable: true, testResults: 'trivy-image-medium.xml'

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

   // stage('Push Docker Image') {  //temp comment
   //    steps {
   //      withDockerRegistry(credentialsId: 'docker-hub-credentials', url: '') {
   //        sh 'docker push azdn949/solar-system:$GIT_COMMIT'
   //        sh 'docker rmi -f azdn949/solar-system:$GIT_COMMIT'
   //      }
   //    }
   //  } 

    // stage('Deploy - AWS EC2') { //temp comment
    //   when {
    //       expression {
    //           return env.GIT_BRANCH ==~ /origin\/feature\/.*/
    //       }
    //   }
    //   steps {
    //       script {
    //           sshagent(['aws-dev-deploy-ec2-instance']) {
    //               sh '''
    //               ssh -o StrictHostKeyChecking=no ubuntu@13.126.27.50 "
    //               if sudo docker ps -a | grep -q 'solar-system'; then
    //                   echo 'Container found. Stopping...'
    //                   sudo docker stop solar-system && sudo docker rm -f solar-system
    //                   echo 'Container stopped and removed.'
    //               fi
  
    //               sudo docker run --name solar-system \
    //                 -e MONGO_URI=$MONGO_URI \
    //                 -e MONGO_USERNAME=$MONGO_USERNAME \
    //                 -e MONGO_PASSWORD=$MONGO_PASSWORD \
    //                 -p 3001:3001 -d azdn949/solar-system:$GIT_COMMIT_ID        
    //               "
    //               '''
    //                //Replace GIT_COMMIT_ID with GIT_COMMIT
    //           }
    //       }
    //    }
    // }

    // stage('Integration Testing - AWS EC2') {  //temp comment
    //   when {
    //       expression {
    //           return env.GIT_BRANCH ==~ /origin\/feature\/.*/
    //       }
    //   }
    //   steps {
    //     sh 'printenv | grep -i branch'
    
    //     withAWS(credentials: 'aws-s3-ec2-lambda-creds', region: 'ap-south-1') {
    //             sh '''
    //                 chmod +x integration-testing-ec2.sh
    //                 bash integration-testing-ec2.sh
    //             '''
    //     }
    //   }
    // }

    // stage('K8S Update Image Tag') { // This stage will be get executed on the PR of the github repo app source code (solar-system) from feature to main  //temp comment
    //     //when { branch 'PR*' }
    //     steps {
    //       script {
    //         if (fileExists('solar-system-gitops-argocd')) {
    //           sh 'rm -rf solar-system-gitops-argocd'
    //         }
    //       }
    //       sh 'git clone -b main https://github.com/azdn949-org/solar-system-gitops-argocd.git'
    //       dir('solar-system-gitops-argocd/kubernetes') {
    //         sh '''
    //           git checkout main
    //           git checkout -b feature-$BUILD_ID
              
    //           sed -i "s#image: .*#image: azdn949/solar-system:$GIT_COMMIT_ID#g" deployment.yml   
    //           git config user.email "azdn949@gmail.com"
    //           git config user.name "azdn949"
    //           git remote set-url origin https://$GITHUB_TOKEN@github.com/azdn949-org/solar-system-gitops-argocd.git
    //           git add deployment.yml
    //           git commit -m "Update Docker image to $GIT_COMMIT_ID"
    //           git push -u origin feature-$BUILD_ID
    //         '''
    //       }
    //     }
    // }    // sed -i "s#image: .*#image: azdn949/solar-system:$GIT_COMMIT_ID$BUILD_ID#g" deployment.yml

    // stage('K8S - Raise PR') {  //temp comment
    //     //when { branch 'PR*' }
    //     environment {
    //         REPO_OWNER  = 'azdn949-org'
    //         REPO_NAME   = 'solar-system-gitops-argocd'
    //         HEAD_BRANCH = "feature-${env.BUILD_ID}"
    //         BASE_BRANCH = 'main'
    //         PR_TITLE    = "PR #${env.BUILD_ID} - Updated Docker Image"
    //     }
    //     steps {
    //         sh '''
    //             JSON_PAYLOAD=$(printf '{"title":"%s","body":"Updated Docker image in deployment manifest","head":"%s","base":"%s"}' \
    //               "$PR_TITLE" "$HEAD_BRANCH" "$BASE_BRANCH")

    //             curl -sS -f -L -o /dev/null \
    //               -X POST \
    //               -H "Accept: application/vnd.github+json" \
    //               -H "Authorization: Bearer $GITHUB_TOKEN" \
    //               -H "X-GitHub-Api-Version: 2022-11-28" \
    //               "https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/pulls" \
    //               -d "$JSON_PAYLOAD"
    //         '''
    //     }
    // }

    // stage('App Deployed?') {  //temp comment
    //   // when {
    //   //   branch 'PR*'
    //   // }
    //   steps {
    //     timeout(time: 1, unit: 'DAYS') {
    //       input message: 'Has the PR been merged and Argo CD synced?',
    //             ok: 'Yes, proceed with DAST'
    //     }
    //   }
    // }

    // stage('DAST - OWASP ZAP') { // http://<K8S_IP>:30001/api/docs/ Here replace K8S_IP with k8s worker ip    //temp comment
    //   // when {
    //   //   branch 'PR*'
    //   // }
    //   steps {
    //     sh '''
    //       chmod 777 $(pwd)
    //       docker run -v $(pwd):/zap/wrk/:rw \
    //         ghcr.io/zaproxy/zaproxy zap-api-scan.py \
    //         -t http://3.110.41.176:30001/api-docs/ \
    //         -f openapi \
    //         -r zap_report.html \
    //         -w zap_report.md \
    //         -J zap_report.json \
    //         -x zap_report.xml \
    //         -c zap-ignore-rules.tsv
    //     '''
    //   }
    //   post {
    //     always {
    //         publishHTML(
    //             allowMissing: true,
    //             alwaysLinkToLastBuild: true,
    //             keepAll: true,
    //             reportDir: './',
    //             reportFiles: 'zap_report.html',
    //             reportName: 'DAST - OWASP ZAP Report'
    //             )
    //         }
    //     }
    // }

    // stage('Upload - AWS S3') {    //temp comment
    //   // when {
    //   //   anyOf {
    //   //     branch 'PR*'
    //   //     branch 'main'
    //   //   }
        
    //   // }
    //   steps {
    //     withAWS(credentials: 'aws-s3-ec2-lambda-creds', region: 'ap-south-1') {
    //       sh '''
    //         ls -ltr
    //         mkdir reports-$BUILD_ID
    //         cp -rf coverage/ reports-$BUILD_ID/
    //         cp dependency* test-results.xml trivy*.* zap*.* reports-$BUILD_ID/
    //         ls -ltr reports-$BUILD_ID/
    //       '''
    //       s3Upload(
    //         file: "reports-$BUILD_ID",
    //         bucket: 'solar-system-jenkins-reports-buckket',
    //         path: "jenkins-$BUILD_ID/"
    //       )
    //     }
    //   }
    // }

    stage('Deploy to Prod?') {
        // when {
        //     branch 'main'
        // }
        steps {
            timeout(time: 1, unit: 'DAYS') {
                input message: 'Deploy to Production?',
                      ok: 'YES! Let us try this on Production',
                      submitter: 'admin'
            }
        }
    }

    // stage('Lambda - S3 Upload & Deploy') {
    //      // when { branch 'main' }
    //       steps {
    //           withAWS(credentials: 'aws-s3-ec2-lambda-creds', region: 'ap-south-1') {
    //               sh '''
    //                   echo "----- Before Modification app.js-----"
    //                   tail -5 app.js
      
    //                   echo "----- Modifying app.js for Lambda -----"
    //                   sed -i \
    //                   -e '/const PORT = process.env.PORT/,/module.exports = app;/ s/^/\/\//' \
    //                   -e 's/^#module.exports.handler/module.exports.handler/' \
    //                   app.js
      
    //                   echo "----- After Modification app.js-----"
    //                   tail -5 app.js

    //                   echo "----- Before Modification index.html-----"
    //                   grep "SOLAR <i class=\"fa fa-rocket\"></i> SYSTEM" index.html
                      
    //                   echo "----- Modifying index.html for Lambda -----"
    //                   sed -i 's|SOLAR <i class="fa fa-rocket"></i> SYSTEM|SOLAR <i class="fa fa-rocket"></i> SYSTEM "${BUILD_ID}"|g' index.html

    //                   echo "----- After Modification index.html-----"
    //                   grep "SOLAR <i class=\"fa fa-rocket\"></i> SYSTEM" index.html
    //               '''
      
    //               sh '''
    //                   echo "----- Creating deployment package -----"
    //                   zip -qr solar-system-lambda-${BUILD_ID}.zip app* package* index.html node*
    //                   ls -ltr solar-system-lambda-${BUILD_ID}.zip

    //                   echo "----- After Modification -----"
    //                   tail -5 app.js
    //               '''
      
    //               s3Upload(
    //                   file: "solar-system-lambda-${BUILD_ID}.zip",
    //                   bucket: 'solar-system-lambda-buckket'
    //               )
    //           }
      
    //           sh '''
    //               echo "----- Updating Lambda function code -----"
    //               aws lambda update-function-code \
    //                   --function-name solar-system-function \
    //                   --s3-bucket solar-system-lambda-buckket \
    //                   --s3-key solar-system-lambda-${BUILD_ID}.zip
    //           '''
    //       }
    //   }

    stage('Lambda - S3 Upload & Deploy') {
          // when { branch 'main' }
          steps {
              withAWS(credentials: 'aws-s3-ec2-lambda-creds', region: 'ap-south-1') {
                  sh '''
                      echo "----- Before Modification app.js -----"
                      tail -5 app.js
      
                      echo "----- Modifying app.js for Lambda -----"
                      sed -i \
                      -e '/const PORT = process.env.PORT/,/module.exports = app;/ s|^|//|' \
                      -e 's|^[[:space:]]*//module.exports.handler|module.exports.handler|' \
                      app.js
      
                      echo "----- After Modification app.js -----"
                      tail -5 app.js
      
                      echo "----- Before Modification index.html -----"
                      grep 'SOLAR <i class="fa fa-rocket"></i> SYSTEM' index.html
      
                      echo "----- Modifying index.html for Lambda -----"
                      sed -i "s|SOLAR <i class=\\"fa fa-rocket\\"></i> SYSTEM|SOLAR <i class=\\"fa fa-rocket\\"></i> SYSTEM ${BUILD_ID}|g" index.html
      
                      echo "----- After Modification index.html -----"
                      grep 'SOLAR <i class="fa fa-rocket"></i> SYSTEM' index.html
      
                      echo "----- Creating deployment package -----"
                      zip -qr solar-system-lambda-${BUILD_ID}.zip app* package* index.html node*
                      ls -ltr solar-system-lambda-${BUILD_ID}.zip
                  '''
      
                  s3Upload(
                      file: "solar-system-lambda-${BUILD_ID}.zip",
                      bucket: 'solar-system-lambda-buckket'
                  )
      
                  sh '''
                      echo "----- Updating Lambda function code -----"
                      aws lambda update-function-code \
                          --function-name solar-system-function \
                          --s3-bucket solar-system-lambda-buckket \
                          --s3-key solar-system-lambda-${BUILD_ID}.zip
                  '''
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
