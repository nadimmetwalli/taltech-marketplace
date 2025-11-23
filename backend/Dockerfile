# 1) BUILD STAGE
FROM gradle:8.7.0-jdk21-alpine AS build
WORKDIR /app

COPY build.gradle* settings.gradle* ./
COPY gradle ./gradle
COPY gradlew ./

COPY src ./src

RUN ./gradlew bootJar --no-daemon -x test

# 2) RUN STAGE, start JAR-i
FROM eclipse-temurin:21-jre
WORKDIR /app

# copy build to jar
COPY --from=build /app/build/libs/*.jar app.jar

EXPOSE 8081

ENTRYPOINT ["java", "-jar", "app.jar"]
