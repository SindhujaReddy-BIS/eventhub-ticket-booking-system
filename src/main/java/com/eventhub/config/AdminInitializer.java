
package com.eventhub.config;

import com.eventhub.entity.User;
import com.eventhub.repository.UserRepository;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminInitializer {

    @Bean
    public CommandLineRunner createAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            String adminEmail = "admin@eventhub.com";

            if (!userRepository.existsByEmail(adminEmail)) {

                User admin = new User();

                admin.setFirstName("EventHub");
                admin.setLastName("Admin");
                admin.setEmail(adminEmail);
                admin.setPassword(
                        passwordEncoder.encode("Admin@12345")
                );
                admin.setRole("ADMIN");

                userRepository.save(admin);

                System.out.println("ADMIN ACCOUNT CREATED SUCCESSFULLY!");
            }
        };
    }
}
