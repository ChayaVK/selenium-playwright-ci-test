package com.qamadeeasy.switchguide;

import org.testng.IRetryAnalyzer;
import org.testng.ITestResult;

// Retries a failed test one more time
public class RetryOnce implements IRetryAnalyzer {
    private int count = 0;

    @Override
    public boolean retry(ITestResult result) {
        return count++ < 1;
    }
}
