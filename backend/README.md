# Veltro Bookmarks API

Java 17 / Spring Boot 3.5 / Maven / MySQL backend for the mobile app.

1. Start MySQL from the repository root with `docker compose up -d mysql`.
2. Set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` if you are not using the development defaults.
3. From this directory run `mvn spring-boot:run`.
4. For a physical Android device, set `EXPO_PUBLIC_API_BASE_URL` in the app root `.env` to `http://<development-machine-LAN-IP>:8080`, then restart Expo.

Flyway creates the schema and seeds the predefined categories on first start. The API allows duplicate URLs; the client checks for normalized duplicates and asks before saving another copy.
