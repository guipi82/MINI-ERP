package com.example.demo.web;

import com.example.demo.domain.Patient;
import com.example.demo.repo.PatientRepository;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/api/patients")
@CrossOrigin // schnell & pragmatisch; später gezielt konfigurieren
public class PatientController {
  private final PatientRepository repo;
  public PatientController(PatientRepository repo) { this.repo = repo; }

  @PostMapping
  public ResponseEntity<Patient> create(@Valid @RequestBody Patient p) {
    return ResponseEntity.ok(repo.save(p));
  }

  @GetMapping
  public List<Patient> list(@RequestParam(required = false) String q) {
    return (q == null || q.isBlank()) ? repo.findAll()
      : repo.findByLastNameContainingIgnoreCase(q);
  }
}
