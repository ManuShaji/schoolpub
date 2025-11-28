package com.littleangels.service;

import org.springframework.stereotype.Service;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.URL;
import java.util.*;

@Service
public class CsvMarksService {

    public Map<String, Object> searchMarks(String csvUrl, String searchTerm, String rollNo) throws Exception {
        List<Map<String, String>> results = new ArrayList<>();
        List<String> headers = new ArrayList<>();

        try (BufferedReader reader = new BufferedReader(new InputStreamReader(new URL(csvUrl).openStream()))) {
            String line = reader.readLine();
            if (line != null) {
                headers = Arrays.asList(line.split(","));
            }

            while ((line = reader.readLine()) != null) {
                String[] values = line.split(",");
                Map<String, String> row = new LinkedHashMap<>();

                for (int i = 0; i < Math.min(headers.size(), values.length); i++) {
                    row.put(headers.get(i).trim(), values[i].trim());
                }

                // Search logic
                if (rollNo != null && !rollNo.isEmpty()) {
                    // Search by roll number (exact match)
                    if (row.getOrDefault(headers.get(0), "").equalsIgnoreCase(rollNo)) {
                        results.add(row);
                        break; // Roll number is unique
                    }
                } else if (searchTerm != null && !searchTerm.isEmpty()) {
                    // Search by name (partial match, may have duplicates)
                    String studentName = row.getOrDefault(headers.get(1), "");
                    if (studentName.toLowerCase().contains(searchTerm.toLowerCase())) {
                        results.add(row);
                    }
                }
            }
        }

        Map<String, Object> response = new HashMap<>();
        response.put("headers", headers);
        response.put("results", results);
        response.put("count", results.size());

        return response;
    }
}
