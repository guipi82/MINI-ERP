package com.example.demo.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.domain.Patient;

import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Long> {
  List<Patient> findByLastNameContainingIgnoreCase(String q);
}
