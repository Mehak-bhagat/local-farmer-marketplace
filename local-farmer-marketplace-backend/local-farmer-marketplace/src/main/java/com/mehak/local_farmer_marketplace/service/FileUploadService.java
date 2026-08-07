package com.mehak.local_farmer_marketplace.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;

@Service
public class FileUploadService {


    private final String uploadFolder = "uploads/";


    public String uploadImage(MultipartFile file) throws IOException {


        Path path = Paths.get(uploadFolder);


        // Create folder if it does not exist
        if (!Files.exists(path)) {

            Files.createDirectories(path);

        }


        String fileName =
                System.currentTimeMillis()
                        + "_"
                        + file.getOriginalFilename();


        Path filePath =
                path.resolve(fileName);


        Files.copy(
                file.getInputStream(),
                filePath,
                StandardCopyOption.REPLACE_EXISTING
        );


        return "/images/" + fileName;

    }

}
