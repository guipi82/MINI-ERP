package com.example.demo.domain;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDate;
import lombok.*;

// Lombok erzeugt Getter/Setter/Konstruktoren/equals/hashCode/toString
@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Patient {
  @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank private String firstName;
  @NotBlank private String lastName;
  @Past private LocalDate dob;

  @NotBlank
  @NotBlank @Column(unique = true)
  private String insuranceId;

  // getters/setters
  // (Falls Lombok installiert: @Data, @NoArgsConstructor, @AllArgsConstructor)
}
