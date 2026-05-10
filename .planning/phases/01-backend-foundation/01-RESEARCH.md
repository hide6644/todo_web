# Phase 1: Backend Foundation - Research

**Date:** 2026-05-03
**Status:** COMPLETE

## Objective
Research the optimal way to initialize a Spring Boot 4.0.6 project with Java 21, Virtual Threads, and H2 database support.

## Findings

### 1. Project Initialization
- **Spring Initializr**: Use Maven, Java 21, Spring Boot 4.0.6.
- **Package**: `com.example.todo`.
- **Dependencies**:
    - `spring-boot-starter-web` (REST API)
    - `spring-boot-starter-data-jpa` (Persistence)
    - `com.h2database:h2` (Runtime scope)
    - `org.projectlombok:lombok` (Optional but recommended for boilerplate)
    - `spring-boot-starter-actuator` (Observability)

### 2. Virtual Threads Configuration
- **Property**: `spring.threads.virtual.enabled=true`.
- **Effect**: Configures Tomcat and TaskExecutors to use Virtual Threads (Loom).
- **Compatibility**: H2 JDBC driver is compatible with virtual threads.

### 3. H2 Configuration
- **URL**: `jdbc:h2:mem:testdb`.
- **Console**: Enable via `spring.h2.console.enabled=true` at `/h2-console`.
- **Credentials**: Default `sa` / `password` (or empty).

### 4. Implementation Details
- **Entity**: `Task` with `Long id`, `String title`, `boolean completed`.
- **Controller**: `@RestController` with `@RequestMapping("/api/tasks")`.
- **Repository**: `JpaRepository<Task, Long>`.

## Validation Architecture
- **Unit Tests**: JUnit 5 + Mockito for Service logic.
- **Integration Tests**: `@SpringBootTest` + `TestRestTemplate` or `MockMvc` for API endpoints.
- **Database**: H2 will be used for both development and testing.

## Next Steps for Planning
1. Plan for project initialization in `backend/` directory.
2. Plan for Entity, Repository, and Service implementation.
3. Plan for REST Controller and exception handling.
4. Plan for configuration and enabling Virtual Threads.

---
*Research complete: 2026-05-03*
