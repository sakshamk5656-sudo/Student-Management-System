package com.eduportal.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "files")
public class UploadedFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "file_name")
    private String fileName;

    private String subject;
    private String description;

    @Column(name = "file_path")
    private String filePath;

    @Column(name = "uploaded_date")
    private LocalDateTime uploadedDate;

    public UploadedFile() {}

    public UploadedFile(String fileName, String subject, String description, String filePath, LocalDateTime uploadedDate) {
        this.fileName = fileName;
        this.subject = subject;
        this.description = description;
        this.filePath = filePath;
        this.uploadedDate = uploadedDate;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }

    public LocalDateTime getUploadedDate() { return uploadedDate; }
    public void setUploadedDate(LocalDateTime uploadedDate) { this.uploadedDate = uploadedDate; }
}
