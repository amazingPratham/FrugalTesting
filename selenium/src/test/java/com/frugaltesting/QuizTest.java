package com.frugaltesting;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.*;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardOpenOption;
import java.time.Duration;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class QuizTest {

    private static WebDriver driver;
    private static WebDriverWait wait;
    private static Path outDir = Path.of("selenium","test-output");

    @BeforeAll
    public static void setup() throws IOException {
        Files.createDirectories(outDir);
        Files.createDirectories(outDir.resolve("screenshots"));

        WebDriverManager.chromedriver().setup();
        ChromeOptions opts = new ChromeOptions();
        boolean headless = Boolean.parseBoolean(System.getProperty("headless", "true"));
        if(headless) opts.addArguments("--headless=new");
        opts.addArguments("--no-sandbox");
        opts.addArguments("--disable-dev-shm-usage");
        driver = new ChromeDriver(opts);
        wait = new WebDriverWait(driver, Duration.ofSeconds(15));
    }

    @AfterAll
    public static void teardown(){
        if(driver!=null) driver.quit();
    }

    @Test
    public void runQuizFlow() throws Exception {
        String base = System.getProperty("quiz.url", "http://localhost:8000/");
        driver.get(base);

        writeLog("Opened: " + driver.getCurrentUrl() + " | Title: " + driver.getTitle());
        
        WebElement startBtn = wait.until(ExpectedConditions.elementToBeClickable(By.id("startBtn")));
        takeScreenshot("landing.png");

        startBtn.click();
        
        
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("questionBox")));
        takeScreenshot("quiz-start.png");
        
        
        while(true){
            WebElement qIndex = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("qIndex")));
            WebElement questionBox = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("questionBox")));
            WebElement optionsList = wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("optionsList")));

            writeLog("On " + qIndex.getText() + " -> " + questionBox.getText());
            takeScreenshot("question-" + qIndex.getText().replaceAll("[^0-9]","") + ".png");
            
            List<WebElement> opts = optionsList.findElements(By.tagName("li"));
            if(opts.size() == 0) throw new RuntimeException("No options found");
            opts.get(0).click();
            
            try{
                WebElement nextBtn = driver.findElement(By.id("nextBtn"));
                if(nextBtn.isDisplayed() && nextBtn.isEnabled()){
                    nextBtn.click();
                    Thread.sleep(500);
                    Thread.sleep(500);
                    continue;
                }
            
            // if we reach here, try submit
            WebElement submitBtn = driver.findElement(By.id("submitBtn"));
            submitBtn.click();
            break;
        
        
        // Wait for results
        wait.until(ExpectedConditions.visibilityOfElementLocated(By.id("summary")));
        
        // parse displayed score
        WebElement summary = driver.findElement(By.id("summary"));
        String summaryText = summary.getText();
        
        // count (Correct) occurrences in detailList
        WebElement detail = driver.findElement(By.id("detailList"));
        int correctCount = detail.getText().split("(Correct)", -1).length - 1;
        
        
        // expected pattern: "Score: X / Y"
        int displayedCorrect = -1;
        try{
            String s = summaryText.split("Score:")[1].split("/|")[0].replaceAll("[^0-9]"," ").trim();
            displayedCorrect = Integer.parseInt(s.split(" ")[0]);
        writeLog(String.format("Detected correct=%d total=%d displayed=%d", correctCount, total, displayedCorrect));
        
        
        
        // verify counts align (displayed score may be formatted differently; we at least assert detail count <= total)
        assertTrue(correctCount <= total);
        // if displayed parse succeeded, assert equality
        if(displayedCorrect >= 0) assertEquals(correctCount, displayedCorrect);

        writeLog("Test completed successfully");
    }

    private static void takeScreenshot(String name){
        try{
            File src = ((TakesScreenshot)driver).getScreenshotAs(OutputType.FILE);
            Path dst = outDir.resolve("screenshots").resolve(name);
            Files.copy(src.toPath(), dst, java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        } catch (IOException e){
            writeLog("Screenshot failed: " + e.getMessage());
        }
    }

    private static void writeLog(String msg){
        try{
            String line = java.time.ZonedDateTime.now() + " - " + msg + System.lineSeparator();
            Files.writeString(outDir.resolve("log.txt"), line, StandardOpenOption.CREATE, StandardOpenOption.APPEND);
        } catch (IOException ignored){ }
    }

    
}
